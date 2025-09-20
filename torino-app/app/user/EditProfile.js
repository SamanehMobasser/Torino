"use client";
import React, { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsTrigger } from "@/components/Ui/tabs";
import { Card, CardContent } from "@/components/Ui/card";
import { useGetUserData, useGetUserTours } from "@/core/services/queries";
import { useGetUserTransactions } from "@/core/services/queries";
import { useUpdateUserProfile } from "@/core/services/queries";
import { toPersianDigits } from "@/core/utils/formatNumber";
import DateObject from "react-date-object";
import { Calendar } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

// تبدیل ISO به تاریخ فارسی
const formatToPersian = (isoDate) => {
  if (!isoDate) return "—";
  const date = new DateObject({
    date: isoDate,
    calendar: persian,
    locale: persian_fa,
  });
  return date.format("YYYY/MM/DD");
};
const genderMap = {
  male: "مرد",
  female: "زن",
};

const persianWeekdays = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنج‌شنبه",
  "جمعه",
  "شنبه",
];
const persianMonths = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

// تابع کمکی برای تولید 9 رقم عددی از UUID
const generateNineDigitId = (uuid) => {
  // فقط اعداد از UUID استخراج می‌شوند
  const numeric = uuid.replace(/\D/g, "");

  // اگر کمتر از 9 رقم بود با صفر پر می‌کنیم، اگر بیشتر بود 9 رقم اول را می‌گیریم
  return numeric.padEnd(9, "0").slice(0, 9);
};

// تابع کمکی برای گرفتن شماره سفارش 8 رقمی
const getShortOrderId = (uuid) => {
  // حذف خط تیره‌ها و گرفتن 8 کاراکتر آخر
  const str = uuid.replace(/-/g, "");
  const short = str.slice(-8); // 8 کاراکتر آخر
  // تبدیل حروف به اعداد (a=1, b=2,... f=15) و سپس به عدد دهدهی
  const num = parseInt(short, 16);
  // اگر عدد کمتر از 8 رقم شد، صفر پر می‌کنیم
  return num.toString().padStart(8, "0");
};

function formatPersianDate(dateString) {
  if (!dateString) return "—";
  const date = new Date(dateString);
  const weekday = persianWeekdays[date.getDay()];
  const day = date.getDate();
  const month = persianMonths[date.getMonth()];
  const year = date.getFullYear();
  return `${weekday} ${day} ${month} ${year}`;
}

const ProfileContent = React.memo(
  ({
    code,
    setCode,
    formError,
    setFormError,
    gender,
    setGender,
    birthDate,
    setBirthDate,
  }) => {
    const wrapperRef = useRef(null);
    const { data } = useGetUserData();
    // تاریخ تولد
    const [isOpen, setIsOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [formData, setFormData] = useState({
      fullName: "",
      nationalId: "",
      birthDate: "",
      gender: "",
    });
    const [errors, setErrors] = useState({});
    const { mutate: updateProfile, isLoading } = useUpdateUserProfile();
    const queryClient = useQueryClient();

    const [profileFormData, setProfileFormData] = useState({
      mobile: data?.mobile || "",
      email: data?.email || "",
      fullName: data?.fullName || "",
      gender: gender || "",
      birthDate: birthDate || "",
      nationalId: code || "",
      payment: {
        debitCard_code: "",
        shaba_code: "",
        accountIdentifier: "",
      },
    });
    const [bankFormData, setBankFormData] = useState({
      debitCard_code: "",
      shaba_code: "",
      accountIdentifier: "",
    });
    const [bankErrors, setBankErrors] = useState({});
    const handleSavePersonal = () => {
      const payload = {
        fullName: formData.fullName,
        nationalId: formData.nationalId,
        birthDate: formData.birthDate,
        gender: formData.gender,
      };

      updateProfile(payload, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["user-data"] }); // داده جدید بیاد
          setProfileFormData((prev) => ({
            ...prev,
            ...payload,
          })); // توی state محلی هم آپدیت بشه
          router.push("/user");
        },
        onError: (err) => console.error(err),
      });
    };
    const validateBankForm = () => {
      const errors = {};
      const { debitCard_code, shaba_code, accountIdentifier } = bankFormData;

      if (debitCard_code.length !== 16) {
        errors.debitCard_code = "شماره کارت باید 16 رقم باشد";
      }
      if (accountIdentifier.length !== 13) {
        errors.accountIdentifier = "شماره حساب باید 13 رقم باشد";
      }
      if (!/^IR[0-9]{22}$/.test(shaba_code)) {
        errors.shaba_code = "شماره شبا باید 24 کاراکتر و با IR شروع شود";
      }

      return errors;
    };

    const handleSaveBank = () => {
      const errors = validateBankForm();
      if (Object.keys(errors).length > 0) {
        setBankErrors(errors);
        return;
      }

      const payload = {
        payment: { ...bankFormData },
      };

      updateProfile(payload, {
        onSuccess: () => {
          queryClient.invalidateQueries(["user-data"]);
          setProfileFormData((prev) => ({
            ...prev,
            payment: { ...payload.payment },
          }));
          router.push("/user");
        },
        onError: (err) => console.error(err),
      });
    };

    useEffect(() => {
      if (data) {
        setProfileFormData({
          mobile: data.mobile || "",
          email: data.email || "",
          fullName: data?.fullName || "",
          gender: data.gender || "",
          birthDate: data.birthDate || "",
          nationalId: data.nationalId || "",
        });
        setFormData({
          fullName: data?.fullName || "",
          nationalId: data.nationalId || "",
          birthDate: data.birthDate || "",
          gender: data.gender || "",
        });
        setBankFormData({
          debitCard_code: data.payment?.debitCard_code || "",
          shaba_code: data.payment?.shaba_code || "",
          accountIdentifier: data.payment?.accountIdentifier || "",
        });
      }
    }, [data]);

    const handleDateChange = (date) => {
      setFormData((prev) => ({ ...prev, birthDate: date }));
      setErrors((prev) => ({ ...prev, birthDate: "" }));
    };

    const handleSaveProfile = () => {
      updateProfile({ fullName, nationalId, birthDate, gender, email });
    };

    const router = useRouter();

    const handleEmailUpdate = () => {
      // اعتبارسنجی ایمیل
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!profileFormData.email) {
        setErrors((prev) => ({ ...prev, email: "ایمیل نمی‌تواند خالی باشد" }));
        return;
      }
      if (!emailRegex.test(profileFormData.email)) {
        setErrors((prev) => ({ ...prev, email: "ایمیل وارد شده معتبر نیست" }));
        return;
      }

      // اگر درست بود، ارسال اطلاعات
      updateProfile(profileFormData, {
        onSuccess: () => {
          queryClient.invalidateQueries(["user-data"]); // بروزرسانی داده‌ها
          router.push("/user"); // هدایت به صفحه UserProfile
        },
        onError: (err) => {
          console.error(err);
        },
      });
    };

    // بستن تقویم وقتی بیرون کلیک میشه
    useEffect(() => {
      function handleClickOutside(e) {
        if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
          setIsOpen(false);
        }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    const handleBankChange = (field, value) => {
      if (field === "shaba_code") {
        // اجازه می‌ده خالی باشه، یا I، یا IR، یا IR+عدد
        if (!/^IR?[0-9]*$/.test(value) && !/^I?$/.test(value)) return;
      } else {
        if (!/^[0-9]*$/.test(value)) return; // فقط اعداد
      }

      setBankFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      setBankErrors((prev) => ({ ...prev, [field]: "" }));
    };
    const handleCancel = () => {
      router.push("/user"); // میره به صفحه پروفایل
    };
    return (
      <>
        {/* کارت اطلاعات حساب کاربری */}
        <Card className="w-full p-4 border border-[#00000040]">
          {/* عنوان */}
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-yekan-bold font-normal text-[16px] text-[#000000]">
              اطلاعات حساب کاربری
            </h2>
          </div>

          {/* محتوا */}
          <div className="flex flex-col gap-y-2 md:flex-row md:gap-x-12 md:items-center">
            {/* شماره موبایل */}
            <div className="flex justify-between md:justify-start md:gap-x-2 md:flex-1">
              <span className="text-right font-yekan-regular font-light text-[14px] text-[#000000]">
                شماره موبایل:
              </span>
              <span className="text-left font-vazir font-normal text-[14px] text-[#000000]">
                {toPersianDigits(data?.mobile || "—")}
              </span>
            </div>

            {/* ایمیل */}
            <div className="flex justify-between  md:gap-x-[0.5rem] md:flex-1 ">
              <div className="flex flex-col md:flex-1 ">
                <input
                  type="email"
                  placeholder="آدرس ایمیل"
                  value={profileFormData.email}
                  onChange={(e) => {
                    setProfileFormData((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, email: "" })); // پاک کردن خطا هنگام تغییر
                  }}
                  className="w-[186px] md:w-[255px] border rounded-[5px] border-[#00000080] text-right font-yekan-regular font-light text-[14px] text-[#000000] p-2 placeholder:text-[12px]"
                />

                {errors.email && (
                  <span className="text-red-500 text-[12px] mt-1">
                    {errors.email}
                  </span>
                )}
              </div>
              {/* دکمه تایید */}
              <div className=" md:ml-2 flex-shrink-0">
                <button
                  onClick={handleEmailUpdate}
                  className="w-[93px] h-[40px] rounded-[5px] bg-[#28A745] font-yekan-bold font-semibold text-[16px] text-[#FFFFFF] flex items-center justify-center"
                >
                  تایید
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* کارت اطلاعات شخصی */}

        <Card className="w-full p-4 border border-[#00000040]">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-yekan-bold text-[16px] text-[#000000]">
              ویرایش اطلاعات شخصی
            </h2>
          </div>

          <div className="flex flex-col gap-y-2">
            {/* موبایل: نام + کد ملی */}
            <div className="flex flex-col gap-y-2 md:flex-row md:gap-x-4">
              <input
                placeholder="نام و نام خانوادگی"
                className="w-full md:flex-1 border rounded-[5px] border-[#00000080] text-right font-yekan-regular font-light text-[14px] text-[#000000] p-2 placeholder:text-[12px]"
                value={formData.fullName}
                maxLength={100} // محدودیت 100 کاراکتر
                onChange={(e) => {
                  const value = e.target.value;

                  // فقط حروف فارسی/انگلیسی و فاصله مجاز است
                  const regex = /^[\u0600-\u06FFa-zA-Z\s]*$/;

                  // بررسی وجود اعداد فارسی و انگلیسی
                  const containsNumber = /[0-9\u06F0-\u06F9]/.test(value);

                  if (regex.test(value) && !containsNumber) {
                    setFormData({ ...formData, fullName: value });
                    setErrors((prev) => ({ ...prev, fullName: "" }));
                  } else {
                    setErrors((prev) => ({
                      ...prev,
                      fullName: "فقط حروف مجاز است (بدون عدد یا کاراکتر خاص)",
                    }));
                  }
                }}
              />
              {errors.fullName && (
                <span className="text-red-500 text-[12px] mt-1">
                  {errors.fullName}
                </span>
              )}

              <input
                type="text"
                maxLength={10}
                placeholder="کد ملی"
                value={formData.nationalId}
                onChange={(e) =>
                  setFormData({ ...formData, nationalId: e.target.value })
                }
                className="w-full md:flex-1 border rounded-[5px] border-[#00000080] text-right font-yekan-regular text-[14px] p-2 placeholder:text-right"
              />

              {/* دسکتاپ: تاریخ تولد */}
              <div className="hidden md:block relative w-full md:flex-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="w-full border rounded-[5px] border-[#00000080] text-right p-2 font-yekan-regular font-light text-[14px] text-[#000000]"
                >
                  <span className={value ? "" : "text-[#00000080]"}>
                    {value ? value.format("YYYY/MM/DD") : "تاریخ تولد"}
                  </span>
                </button>

                {isOpen && (
                  <div className="absolute top-16 z-50 bg-white border rounded-lg shadow-lg">
                    <Calendar
                      calendar={persian}
                      locale={persian_fa}
                      value={value}
                      onChange={(date) => {
                        setValue(date);
                        setFormData((prev) => ({
                          ...prev,
                          birthDate: date.format("YYYY-MM-DD"),
                        }));
                        setIsOpen(false);
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* موبایل: جنسیت و تاریخ تولد */}
            <div className="flex flex-col gap-y-2 md:flex-row md:gap-x-4 md:w-full">
              <select
                value={formData.gender}
                onChange={(e) =>
                  setFormData({ ...formData, gender: e.target.value })
                }
                className="w-full md:w-1/3 border rounded-[5px] border-[#00000080] text-right font-yekan-regular font-light text-[14px] text-[#000000] p-2"
              >
                <option value="male">{genderMap.male}</option>
                <option value="female">{genderMap.female}</option>
              </select>

              {/* موبایل: تاریخ تولد */}
              <div className="md:hidden relative w-full">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="w-full border rounded-[5px] border-[#00000080] text-right p-2 font-yekan-regular font-light text-[14px] text-[#000000]"
                >
                  <span className={value ? "" : "text-[#00000080]"}>
                    {value ? value.format("YYYY/MM/DD") : "تاریخ تولد"}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-2 bg-white border rounded-lg shadow-lg">
                    <Calendar
                      calendar={persian}
                      locale={persian_fa}
                      value={value}
                      onChange={(date) => {
                        setValue(date);
                        setFormData((prev) => ({
                          ...prev,
                          birthDate: date.format("YYYY-MM-DD"),
                        }));
                        setIsOpen(false);
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:block w-[calc(100%+32px)] -ml-4 -mr-4 border-b border-[#00000033] my-5"></div>
          <div className="flex justify-end gap-x-2 py-4">
            <button
              onClick={handleSavePersonal}
              className="w-1/2 md:w-[144px] h-[41px] rounded-[5px] bg-[#28A745] text-[#FFFFFF] font-yekan-bold font-semibold text-[16px]"
            >
              تایید
            </button>
            <button
              onClick={handleCancel}
              className="w-1/2 md:w-[144px] h-[41px] rounded-[5px] border-2 border-[#28A745] text-[#28A745] font-yekan-bold font-semibold text-[16px] bg-transparent"
            >
              انصراف
            </button>
          </div>
        </Card>

        {/* کارت اطلاعات حساب بانکی */}
        <Card className="w-full p-4 border border-[#00000040]">
          {/* عنوان */}
          <div className="flex justify-between items-center my-5">
            <h2 className="font-yekan-bold text-[16px] text-[#000000]">
              ویرایش اطلاعات حساب بانکی
            </h2>
          </div>

          {/* محتوا */}
          <div className="flex flex-col gap-y-2 md:flex-row md:gap-x-4">
            <input
              placeholder="شماره کارت"
              value={bankFormData.debitCard_code}
              onChange={(e) =>
                handleBankChange("debitCard_code", e.target.value)
              }
              className="w-full md:flex-1 border rounded-[5px] border-[#00000080] text-right font-yekan-regular font-light text-[14px] text-[#000000] p-2 placeholder:text-[12px]"
            />
            {bankErrors.debitCard_code && (
              <p className="text-red-500 text-[12px]">
                {bankErrors.debitCard_code}
              </p>
            )}

            <input
              placeholder="شماره شبا"
              value={bankFormData.shaba_code}
              onChange={(e) => handleBankChange("shaba_code", e.target.value)}
              className="w-full md:flex-1 border rounded-[5px] border-[#00000080] text-right font-yekan-regular font-light text-[14px] text-[#000000] p-2 placeholder:text-[12px]"
            />
            {bankErrors.shaba_code && (
              <p className="text-red-500 text-[12px]">
                {bankErrors.shaba_code}
              </p>
            )}
            <input
              placeholder="شماره حساب"
              value={bankFormData.accountIdentifier}
              onChange={(e) =>
                handleBankChange("accountIdentifier", e.target.value)
              }
              className="w-full md:flex-1 border rounded-[5px] border-[#00000080] text-right font-yekan-regular font-light text-[14px] text-[#000000] p-2 placeholder:text-[12px]"
            />
            {bankErrors.accountIdentifier && (
              <p className="text-red-500 text-[12px]">
                {bankErrors.accountIdentifier}
              </p>
            )}
          </div>
          <div className="hidden md:block w-[calc(100%+32px)] -ml-4 -mr-4 border-b border-[#00000033] my-5"></div>
          <div className="flex justify-end gap-x-2 py-4">
            <button
              onClick={handleSaveBank}
              className="w-1/2 md:w-[144px] h-[41px] rounded-[5px] bg-[#28A745] text-[#FFFFFF] font-yekan-bold font-semibold text-[16px]"
            >
              تایید
            </button>
            <button
              onClick={handleCancel}
              className="w-1/2 md:w-[144px] h-[41px] rounded-[5px] border-2 border-[#28A745] text-[#28A745] font-yekan-bold font-semibold text-[16px] bg-transparent"
            >
              انصراف
            </button>
          </div>
        </Card>
      </>
    );
  }
);

const ToursContent = React.memo(({ tours }) => {
  if (!tours || tours.length === 0) return <div>هیچ توری موجود نیست</div>;

  const getTourStatus = (endDate) => {
    const now = new Date();
    const tourEnd = new Date(endDate);

    if (tourEnd < now) {
      return {
        text: "به اتمام رسیده",
        color: "text-[#28A745]",
        bg: "bg-[#28A7454D]",
        width: "w-[100px]",
        height: "h-[30px]",
        font: "font-yekan-regular",
        fontSize: "text-[12px]",
        radius: "rounded-[50px]",
      };
    } else {
      return {
        text: "در حال برگزاری",
        color: "text-[#D1B900]",
        bg: "bg-[#D1B9004D]",
        width: "w-[100px]",
        height: "h-[30px]",
        font: "font-yekan-regular",
        fontSize: "text-[12px]",
        radius: "rounded-[50px]",
      };
    }
  };

  return (
    <div className="border border-[#00000033] rounded-[10px] p-4">
      <div className="space-y-4">
        {tours.map((tour) => {
          const status = getTourStatus(tour.endDate);

          return (
            <Card
              key={tour.id}
              className="w-full h-[240px] rounded-[10px] border border-[#00000033] p-4"
            >
              {/* موبایل  */}
              <div className="mb-2 text-left md:hidden">
                <span
                  className={`inline-flex rounded-md items-center justify-center text-sm font-medium ${status.color} ${status.bg} ${status.width} ${status.height} ${status.font} ${status.fontSize} ${status.radius}`}
                >
                  {status.text}
                </span>

                <div className="flex items-center gap-2 mb-3">
                  {/* آیکون تور */}
                  <svg
                    width="18"
                    height="19"
                    viewBox="0 0 18 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.875 9.5C13.875 6.8075 11.6925 4.625 9 4.625C6.3075 4.625 4.125 6.8075 4.125 9.5"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3.74249 4.24249L3.64499 4.14499M14.2575 4.24249L14.355 4.14499L14.2575 4.24249ZM9 2.05999V2V2.05999ZM1.56001 9.5H1.5H1.56001ZM16.5 9.5H16.44H16.5Z"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 11.75H15"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.5 14H13.5"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.75 16.25H11.25"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* نام تور */}
                  <h2 className="font-normal font-yekan-regular text-[14px] text-[#000000] flex items-center">
                    {tour.title || "تور بدون عنوان"}
                  </h2>

                  {/* وسیله نقلیه + آیکون (موبایل) */}
                  {tour.fleetVehicle && (
                    <div className="flex items-center gap-1 mr-[5rem] text-gray-700 text-sm">
                      <svg
                        width="26"
                        height="19"
                        viewBox="0 0 26 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M16.2916 16.214L16.4879 13.9389C16.5144 13.5941 16.822 13.2866 17.1667 13.26L19.4418 13.0638C19.8714 12.9206 20.0782 12.4274 19.8767 12.0138L19.4047 11.0751C19.2933 10.847 18.9857 10.6561 18.7311 10.6561L16.3181 10.6508C16.1431 10.6561 15.9045 10.5554 15.7825 10.4334L14.2711 8.92194C14.0483 8.6992 14.1067 8.42873 14.3984 8.30676L18.1266 6.82713C18.7099 6.59379 18.8266 6.04225 18.3811 5.59677L17.697 4.91264C17.3417 4.55732 16.6682 4.41413 16.2015 4.60505L11.9588 6.2915C11.8369 6.33923 11.6512 6.30211 11.5558 6.20665L9.96479 4.61566C9.46628 4.11715 8.51169 3.89441 7.83817 4.11184C7.59952 4.19139 7.4139 4.37701 7.33435 4.61566C7.11692 5.28918 7.34496 6.24908 7.84347 6.74759L9.43446 8.33858C9.52992 8.43404 9.56704 8.61965 9.51931 8.74163L7.83817 12.979C7.64195 13.4404 7.78513 14.1139 8.14046 14.4692L8.82458 15.1533C9.27006 15.5988 9.8216 15.4821 10.0549 14.8988L11.5346 11.1705C11.6459 10.8789 11.927 10.8205 12.1498 11.0433L13.6612 12.5547C13.7832 12.6767 13.8839 12.9153 13.8839 13.085L13.8892 15.498C13.8892 15.7526 14.0748 16.0549 14.3082 16.1716L15.2469 16.6435C15.6499 16.8557 16.1484 16.6542 16.2916 16.214Z"
                          stroke="#282828"
                          strokeOpacity="0.9"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{tour.fleetVehicle}</span>
                    </div>
                  )}
                </div>

                <span className="text-green-600 text-sm">
                  {tour.status === "done" ? "✅ انجام شده" : ""}
                </span>
              </div>

              {/* دسکتاپ: grid سه ستونی + سطر دوم زیر ستون 1 و 2 */}
              <div className="hidden md:grid md:grid-cols-3 md:gap-4 mb-2 items-center text-right">
                {/* سطر اول - ستون 1: نام تور */}
                <div className="flex items-center gap-1 text-gray-700 text-[14px]">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18.5 12C18.5 8.41 15.59 5.5 12 5.5C8.41 5.5 5.5 8.41 5.5 12"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 15H20"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 18H18"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 21H15"
                      stroke="#282828"
                      strokeOpacity="0.9"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <h2 className="font-normal font-yekan-regular text-[18px] text-[#000000]">
                    {tour.title || "تور بدون عنوان"}
                  </h2>
                </div>

                {/* سطر اول - ستون 2: حمل و نقل  */}
                <div className="flex items-center gap-1 text-gray-700 text-sm">
                  {tour.fleetVehicle ? (
                    <>
                      <svg
                        width="26"
                        height="19"
                        viewBox="0 0 26 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M16.2916 16.214L16.4879 13.9389C16.5144 13.5941 16.822 13.2866 17.1667 13.26L19.4418 13.0638C19.8714 12.9206 20.0782 12.4274 19.8767 12.0138L19.4047 11.0751C19.2933 10.847 18.9857 10.6561 18.7311 10.6561L16.3181 10.6508C16.1431 10.6561 15.9045 10.5554 15.7825 10.4334L14.2711 8.92194C14.0483 8.6992 14.1067 8.42873 14.3984 8.30676L18.1266 6.82713C18.7099 6.59379 18.8266 6.04225 18.3811 5.59677L17.697 4.91264C17.3417 4.55732 16.6682 4.41413 16.2015 4.60505L11.9588 6.2915C11.8369 6.33923 11.6512 6.30211 11.5558 6.20665L9.96479 4.61566C9.46628 4.11715 8.51169 3.89441 7.83817 4.11184C7.59952 4.19139 7.4139 4.37701 7.33435 4.61566C7.11692 5.28918 7.34496 6.24908 7.84347 6.74759L9.43446 8.33858C9.52992 8.43404 9.56704 8.61965 9.51931 8.74163L7.83817 12.979C7.64195 13.4404 7.78513 14.1139 8.14046 14.4692L8.82458 15.1533C9.27006 15.5988 9.8216 15.4821 10.0549 14.8988L11.5346 11.1705C11.6459 10.8789 11.927 10.8205 12.1498 11.0433L13.6612 12.5547C13.7832 12.6767 13.8839 12.9153 13.8839 13.085L13.8892 15.498C13.8892 15.7526 14.0748 16.0549 14.3082 16.1716L15.2469 16.6435C15.6499 16.8557 16.1484 16.6542 16.2916 16.214Z"
                          stroke="#282828"
                          strokeOpacity="0.9"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{tour.fleetVehicle}</span>
                    </>
                  ) : (
                    <div /> /* placeholder to keep grid alignment */
                  )}
                </div>

                {/* سطر اول - ستون 3: وضعیت (راست چین) */}
                <div className="flex justify-end">
                  <span
                    className={`inline-flex rounded-md items-center justify-center text-sm font-medium ${status.color} ${status.bg} ${status.width} ${status.height} ${status.font} ${status.fontSize} ${status.radius}`}
                  >
                    {status.text}
                  </span>
                </div>

                {/* سطر دوم: قرار گرفتن دقیق زیر ستون 1 و 2 */}
                <div className="col-start-1 col-end-2 mt-2">
                  <div className="">
                    <span className="font-yekan-bold  text-[14px] first-letter:first-line: text-[#000000]">
                      {tour.origin?.name || "—"} به{" "}
                      {tour.destination?.name || "—"}
                    </span>
                    <span className="text-[#00000099] text-[12px] font-vazir font-normal mr-2">
                      {toPersianDigits(formatPersianDate(tour.startDate))}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[14px]">
                  <div className="font-yekan-bold text-[#000000]">
                    تاریخ برگشت
                  </div>
                  <div className="text-[#00000099] font-vazir font-normal mr-2">
                    {toPersianDigits(formatPersianDate(tour.endDate))}
                  </div>
                </div>

                {/* ستون سوم سطر دوم عمداً خالی می‌ماند تا تراز حفظ شود */}
                <div className="col-start-3 col-end-4 mt-2" />
              </div>

              {/* ادامه CardContent: فقط موبایل origin/date باقی می‌مونه (md:hidden) و بقیه موارد بدون تغییر */}
              <CardContent className="space-y-1">
                {/* موبایل: مبدا → مقصد و تاریخ رفت (همان نمایش قبلی) */}
                <div className="flex flex-row items-center text-right text-[14px]  md:hidden">
                  {/* مبدا → مقصد و تاریخ رفت */}
                  <span className="flex items-center font-vazir-bold text-[12px] text-[#000000] gap-1">
                    <span className="font-yekan-bold text-[#000000] text-[12px]">
                      {tour.origin?.name || "—"} به{" "}
                      {tour.destination?.name || "—"}
                    </span>
                    <span className="text-[#00000099] text-[12px] font-vazir font-normal">
                      {toPersianDigits(formatPersianDate(tour.startDate))}
                    </span>
                  </span>

                  {/* تاریخ برگشت */}
                  <div className="flex items-center font-vazir-bold text-[12px] text-[#000000] gap-1">
                    <span className="font-yekan-bold text-[#000000] text-[12px]">
                      تاریخ برگشت
                    </span>
                    <span className="text-[#00000099] font-vazir font-normal">
                      {toPersianDigits(formatPersianDate(tour.endDate))}
                    </span>
                  </div>
                </div>

                <div className="-mx-6">
                  <div className="border-t border-[#00000033] mt-[1rem]"></div>
                </div>

                <div className="flex items-center mt-2 text-sm gap-2">
                  <span>
                    <span className="text-[12px] md:text-[14px] text-[#00000080] font-yekan-regular font-normal">
                      شماره تور:{" "}
                    </span>
                    <span className="text-[12px] md:text-[14px] text-[#282828] font-vazir-medium">
                      {toPersianDigits(generateNineDigitId(tour.id))}
                    </span>
                  </span>

                  <div className="border-l border-[#00000033] h-10 mx-2"></div>

                  <span className="flex items-center gap-1">
                    <span className="text-[12px] md:text-[14px] text-[#00000080] font-yekan-regular font-normal">
                      مبلغ پرداخت شده:{" "}
                    </span>
                    <span className="text-[12px] md:text-[14px] text-[#282828] font-vazir-medium">
                      {toPersianDigits(tour.price)}
                    </span>
                    <span className="text-[12px] md:text-[14px] text-[#00000080] font-yekan-regular font-normal">
                      تومان
                    </span>
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
});

const TransactionsContent = React.memo(() => {
  const { data, isLoading, error } = useGetUserTransactions();

  if (isLoading) return <div>در حال بارگذاری...</div>;
  if (error) return <div>خطا در دریافت تراکنش‌ها: {error.message}</div>;

  const transactions = Array.isArray(data) ? data : data?.data || [];
  if (transactions.length === 0) return <div>هیچ تراکنشی موجود نیست</div>;
  const uniqueTypes = [...new Set(transactions.map((tx) => tx.type))];
  console.log("Unique transaction types:", uniqueTypes);
  return (
    <div className="overflow-x-auto border border-[#00000033] rounded-[10px]">
      <table className="w-full text-right border-collapse">
        <thead className="bg-[#F3F3F3]">
          <tr>
            <th className="p-3 text-[14px] font-yekan-bold">تاریخ و ساعت</th>
            <th className="p-3 text-[14px] font-yekan-bold">مبلغ (تومان)</th>
            <th className="p-3 text-[14px] font-yekan-bold hidden md:table-cell">
              نوع تراکنش
            </th>
            <th className="p-3 text-[14px] font-yekan-bold">شماره سفارش</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr
              key={tx.id}
              className="border-t border-[#00000033] hover:bg-gray-50"
            >
              <td className="p-3 text-[14px] font-vazir">
                {tx.createdAt
                  ? new DateObject({
                      date: new Date(tx.createdAt),
                      calendar: persian,
                      locale: persian_fa,
                    }).format("YYYY/MM/DD HH:mm")
                  : "—"}
              </td>
              <td className="p-3 text-[14px] font-vazir">
                {toPersianDigits(tx.amount)} تومان
              </td>

              <td className="p-3 text-[14px] font-vazir  hidden md:table-cell">
                {tx.type === "Purchase"
                  ? "ثبت نام در تور گردشگری"
                  : tx.type || "—"}
              </td>
              {/* استفاده از id تراکنش به عنوان شماره سفارش */}
              <td className="p-3 text-[14px] font-vazir">
                {toPersianDigits(getShortOrderId(tx.id))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default function EditProfile() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data, isPending, error } = useGetUserData();
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "profile"
  );
  const [userTours, setUserTours] = useState([]);
  const wrapperRef = useRef(null);
  const [code, setCode] = useState("");
  const [formError, setFormError] = useState("");
  const [gender, setGender] = useState("");
  const { data: toursData } = useGetUserTours(activeTab === "tours"); // فقط وقتی تب فعال "تورهای من" است

  useEffect(() => {
    if (data?.data?.gender) {
      setGender(data.data.gender); // مقدار از API
    }
  }, [data]);
  useEffect(() => {
    if (data?.data) {
      setUserTours(data.data.tours || []); // پر کردن ابتدایی برای پروفایل
    }
  }, [data]);

  useEffect(() => {
    if (toursData?.data) {
      setUserTours(toursData.data); // داده‌های واقعی از /user/tours
    }
  }, [toursData]);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        // بستن هر مودال یا تقویم
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    console.log("User data:", data);
  }, [data]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    router.push(`/user?tab=${tab}`);
  };

  if (isPending)
    return (
      <div className="text-gray-400 animate-pulse">در حال بارگذاری...</div>
    );

  if (error)
    return <div className="text-red-500">خطا در دریافت اطلاعات کاربر</div>;

  return (
    <div className="w-full max-w-[327px] sm:max-w-[640px] md:max-w-[1280px] mx-auto px-[1rem] md:px-[18px] py-4">
      <div className="flex flex-col md:flex-row gap-4 min-h-[calc(100vh-4rem)]">
        <aside className="hidden md:block w-1/4">
          <div className="bg-white shadow rounded-xl p-4 space-y-2 h-[170px]">
            <button
              onClick={() => handleTabChange("profile")}
              className={`block flex w-full text-right font-yekan-regular font-normal text-[14px] p-2 rounded-lg ${
                activeTab === "profile"
                  ? "bg-[#28A74540] text-[#28A745] font-bold"
                  : "hover:bg-gray-100"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-[5px]"
              >
                <path
                  d="M10.0003 1.66666C7.81699 1.66666 6.04199 3.44166 6.04199 5.62499C6.04199 7.76666 7.71699 9.49999 9.90033 9.57499C9.96699 9.56666 10.0337 9.56666 10.0837 9.57499C10.1003 9.57499 10.1087 9.57499 10.1253 9.57499C10.1337 9.57499 10.1337 9.57499 10.142 9.57499C12.2753 9.49999 13.9503 7.76666 13.9587 5.62499C13.9587 3.44166 12.1837 1.66666 10.0003 1.66666Z"
                  fill={activeTab === "profile" ? "#28A745" : "#282828"}
                />
                <path
                  d="M14.2338 11.7917C11.9088 10.2417 8.11712 10.2417 5.77546 11.7917C4.71712 12.5 4.13379 13.4583 4.13379 14.4833C4.13379 15.5083 4.71712 16.4583 5.76712 17.1583C6.93379 17.9417 8.46712 18.3333 10.0005 18.3333C11.5338 18.3333 13.0671 17.9417 14.2338 17.1583C15.2838 16.45 15.8671 15.5 15.8671 14.4667C15.8588 13.4417 15.2838 12.4917 14.2338 11.7917Z"
                  fill={activeTab === "profile" ? "#28A745" : "#282828"}
                />
              </svg>
              پروفایل
            </button>
            <button
              onClick={() => handleTabChange("tours")}
              className={`block flex w-full text-right font-yekan-regular font-normal text-[14px] p-2 rounded-lg ${
                activeTab === "tours"
                  ? "bg-[#28A74540] text-[#28A745] font-bold"
                  : "hover:bg-gray-100"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-[5px]"
              >
                <path
                  d="M15.4003 10.2083C15.6336 10.2083 15.8336 10.0083 15.8169 9.775C15.5919 6.75 13.0753 4.375 10.0003 4.375C6.92526 4.375 4.40859 6.75 4.18359 9.775C4.16692 10.0083 4.36692 10.2083 4.60026 10.2083H15.4003Z"
                  fill={activeTab === "tours" ? "#28A745" : "#282828"}
                />
                <path
                  d="M18.333 10.8333H18.2663C17.808 10.8333 17.433 10.4583 17.433 9.99999C17.433 9.54166 17.808 9.16666 18.2663 9.16666C18.7247 9.16666 19.133 9.54166 19.133 9.99999C19.133 10.4583 18.7913 10.8333 18.333 10.8333ZM1.73301 10.8333H1.66634C1.20801 10.8333 0.833008 10.4583 0.833008 9.99999C0.833008 9.54166 1.20801 9.16666 1.66634 9.16666C2.12467 9.16666 2.53301 9.54166 2.53301 9.99999C2.53301 10.4583 2.19134 10.8333 1.73301 10.8333ZM15.8413 4.99166C15.6247 4.99166 15.4163 4.90833 15.2497 4.74999C14.9247 4.42499 14.9247 3.89999 15.2497 3.57499L15.358 3.46666C15.683 3.14166 16.208 3.14166 16.533 3.46666C16.858 3.79166 16.858 4.31666 16.533 4.64166L16.4247 4.74999C16.2663 4.90833 16.058 4.99166 15.8413 4.99166ZM4.15801 4.99166C3.94134 4.99166 3.73301 4.90833 3.56634 4.74999L3.45801 4.63333C3.13301 4.30833 3.13301 3.78333 3.45801 3.45833C3.78301 3.13333 4.30801 3.13333 4.63301 3.45833L4.74134 3.56666C5.06634 3.89166 5.06634 4.41666 4.74134 4.74166C4.58301 4.90833 4.36634 4.99166 4.15801 4.99166ZM9.99967 2.53333C9.54134 2.53333 9.16634 2.19166 9.16634 1.73333V1.66666C9.16634 1.20833 9.54134 0.833328 9.99967 0.833328C10.458 0.833328 10.833 1.20833 10.833 1.66666C10.833 2.12499 10.458 2.53333 9.99967 2.53333Z"
                  fill={activeTab === "tours" ? "#28A745" : "#282828"}
                />
                <path
                  d="M16.6663 13.125H3.33301C2.99134 13.125 2.70801 12.8417 2.70801 12.5C2.70801 12.1583 2.99134 11.875 3.33301 11.875H16.6663C17.008 11.875 17.2913 12.1583 17.2913 12.5C17.2913 12.8417 17.008 13.125 16.6663 13.125Z"
                  fill={activeTab === "tours" ? "#28A745" : "#282828"}
                />
                <path
                  d="M15 15.625H5C4.65833 15.625 4.375 15.3417 4.375 15C4.375 14.6583 4.65833 14.375 5 14.375H15C15.3417 14.375 15.625 14.6583 15.625 15C15.625 15.3417 15.3417 15.625 15 15.625Z"
                  fill={activeTab === "tours" ? "#28A745" : "#282828"}
                />
                <path
                  d="M12.5 18.125H7.5C7.15833 18.125 6.875 17.8417 6.875 17.5C6.875 17.1583 7.15833 16.875 7.5 16.875H12.5C12.8417 16.875 13.125 17.1583 13.125 17.5C13.125 17.8417 12.8417 18.125 12.5 18.125Z"
                  fill={activeTab === "tours" ? "#28A745" : "#282828"}
                />
              </svg>
              تورهای من
            </button>
            <button
              onClick={() => handleTabChange("transactions")}
              className={`block flex w-full text-right font-yekan-regular font-normal text-[14px] p-2 rounded-lg ${
                activeTab === "transactions"
                  ? "bg-[#28A74540] text-[#28A745] font-bold"
                  : "hover:bg-gray-100"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-[5px]"
              >
                <path
                  d="M18.3333 12.5C18.3333 15.725 15.725 18.3333 12.5 18.3333L13.375 16.875"
                  stroke={activeTab === "transactions" ? "#28A745" : "#282828"}
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M1.66699 7.50001C1.66699 4.27501 4.27533 1.66667 7.50033 1.66667L6.62533 3.12501"
                  stroke={activeTab === "transactions" ? "#28A745" : "#282828"}
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11.8496 2.16667H16.4834C17.2295 2.16668 17.4943 2.27125 17.6123 2.38835C17.7289 2.50409 17.833 2.7629 17.833 3.49968V3.50847H10.5V3.49968C10.5 2.76325 10.6042 2.50417 10.7207 2.38835C10.8387 2.27127 11.1037 2.16671 11.8496 2.16667Z"
                  fill={activeTab === "transactions" ? "#28A745" : "#282828"}
                  stroke={activeTab === "transactions" ? "#28A745" : "#282828"}
                />
                <path
                  d="M17.833 5.34166V6.91685C17.833 7.6536 17.7289 7.91241 17.6123 8.02818C17.4943 8.14528 17.2295 8.24986 16.4834 8.24986H11.8496C11.1037 8.24983 10.8387 8.14527 10.7207 8.02818C10.6042 7.91233 10.5 7.65325 10.5 6.91685V5.34166H17.833Z"
                  fill={activeTab === "transactions" ? "#28A745" : "#282828"}
                  stroke={activeTab === "transactions" ? "#28A745" : "#282828"}
                />
                <path
                  d="M3.5166 11.75H8.15039C8.89653 11.75 9.16131 11.8546 9.2793 11.9717C9.39588 12.0874 9.49997 12.3462 9.5 13.083V13.0918H2.16699V13.083C2.16702 12.3466 2.27118 12.0875 2.3877 11.9717C2.50567 11.8546 2.77071 11.75 3.5166 11.75Z"
                  fill={activeTab === "transactions" ? "#28A745" : "#282828"}
                  stroke={activeTab === "transactions" ? "#28A745" : "#282828"}
                />
                <path
                  d="M2.08366 14.425C1.85033 14.425 1.66699 14.6083 1.66699 14.8417V15.675V16.5C1.66699 17.9667 2.03366 18.3333 3.51699 18.3333H8.15033C9.63366 18.3333 10.0003 17.9667 10.0003 16.5V15.675V14.8417C10.0003 14.6083 9.81699 14.425 9.58366 14.425H2.08366Z"
                  fill={activeTab === "transactions" ? "#28A745" : "#282828"}
                />
              </svg>
              تراکنش‌ها
            </button>
          </div>
        </aside>

        <main className="flex-1">
          <div className="block md:hidden font-yekan-regular font-[400] text-[12px] text-[#282828] ">
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <div className="flex justify-between border-b border-[#00000040]">
                <TabsTrigger
                  value="profile"
                  className={`flex  items-center justify-center p-2  ${
                    activeTab === "profile"
                      ? "text-[#28A745]"
                      : "text-[#282828]"
                  }`}
                >
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-[5px]"
                  >
                    <path
                      d="M8.00004 1.83337C6.25337 1.83337 4.83337 3.25337 4.83337 5.00004C4.83337 6.71337 6.17337 8.10004 7.92004 8.16004C7.97337 8.15337 8.02671 8.15337 8.06671 8.16004C8.08004 8.16004 8.08671 8.16004 8.10004 8.16004C8.10671 8.16004 8.10671 8.16004 8.11337 8.16004C9.82004 8.10004 11.16 6.71337 11.1667 5.00004C11.1667 3.25337 9.74671 1.83337 8.00004 1.83337Z"
                      fill={activeTab === "profile" ? "#28A745" : "#282828"}
                    />
                    <path
                      d="M11.3866 9.9333C9.52664 8.6933 6.49331 8.6933 4.61997 9.9333C3.77331 10.5 3.30664 11.2666 3.30664 12.0866C3.30664 12.9066 3.77331 13.6666 4.61331 14.2266C5.54664 14.8533 6.77331 15.1666 7.99997 15.1666C9.22664 15.1666 10.4533 14.8533 11.3866 14.2266C12.2266 13.66 12.6933 12.9 12.6933 12.0733C12.6866 11.2533 12.2266 10.4933 11.3866 9.9333Z"
                      fill={activeTab === "profile" ? "#28A745" : "#282828"}
                    />
                  </svg>
                  پروفایل
                </TabsTrigger>
                <TabsTrigger
                  value="tours"
                  className={`flex items-center justify-center p-2  ${
                    activeTab === "tours" ? "text-[#28A745]" : "text-[#282828]"
                  }`}
                >
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-[5px]"
                  >
                    <path
                      d="M12.3201 8.66667C12.5067 8.66667 12.6667 8.50667 12.6534 8.32C12.4734 5.9 10.4601 4 8.00006 4C5.54006 4 3.52673 5.9 3.34673 8.32C3.33339 8.50667 3.49339 8.66667 3.68006 8.66667H12.3201Z"
                      fill={activeTab === "tours" ? "#28A745" : "#282828"}
                    />
                    <path
                      d="M14.6666 9.16663H14.6133C14.2466 9.16663 13.9466 8.86663 13.9466 8.49996C13.9466 8.13329 14.2466 7.83329 14.6133 7.83329C14.98 7.83329 15.3066 8.13329 15.3066 8.49996C15.3066 8.86663 15.0333 9.16663 14.6666 9.16663ZM1.38663 9.16663H1.33329C0.966626 9.16663 0.666626 8.86663 0.666626 8.49996C0.666626 8.13329 0.966626 7.83329 1.33329 7.83329C1.69996 7.83329 2.02663 8.13329 2.02663 8.49996C2.02663 8.86663 1.75329 9.16663 1.38663 9.16663ZM12.6733 4.49329C12.5 4.49329 12.3333 4.42663 12.2 4.29996C11.94 4.03996 11.94 3.61996 12.2 3.35996L12.2866 3.27329C12.5466 3.01329 12.9666 3.01329 13.2266 3.27329C13.4866 3.53329 13.4866 3.95329 13.2266 4.21329L13.14 4.29996C13.0133 4.42663 12.8466 4.49329 12.6733 4.49329ZM3.32663 4.49329C3.15329 4.49329 2.98663 4.42663 2.85329 4.29996L2.76663 4.20663C2.50663 3.94663 2.50663 3.52663 2.76663 3.26663C3.02663 3.00663 3.44663 3.00663 3.70663 3.26663L3.79329 3.35329C4.05329 3.61329 4.05329 4.03329 3.79329 4.29329C3.66663 4.42663 3.49329 4.49329 3.32663 4.49329ZM7.99996 2.52663C7.63329 2.52663 7.33329 2.25329 7.33329 1.88663V1.83329C7.33329 1.46663 7.63329 1.16663 7.99996 1.16663C8.36663 1.16663 8.66663 1.46663 8.66663 1.83329C8.66663 2.19996 8.36663 2.52663 7.99996 2.52663Z"
                      fill={activeTab === "tours" ? "#28A745" : "#282828"}
                    />
                    <path
                      d="M13.3333 11H2.66663C2.39329 11 2.16663 10.7733 2.16663 10.5C2.16663 10.2267 2.39329 10 2.66663 10H13.3333C13.6066 10 13.8333 10.2267 13.8333 10.5C13.8333 10.7733 13.6066 11 13.3333 11Z"
                      fill={activeTab === "tours" ? "#28A745" : "#282828"}
                    />
                    <path
                      d="M12 13H4C3.72667 13 3.5 12.7733 3.5 12.5C3.5 12.2267 3.72667 12 4 12H12C12.2733 12 12.5 12.2267 12.5 12.5C12.5 12.7733 12.2733 13 12 13Z"
                      fill={activeTab === "tours" ? "#28A745" : "#282828"}
                    />
                    <path
                      d="M10 15H6C5.72667 15 5.5 14.7733 5.5 14.5C5.5 14.2267 5.72667 14 6 14H10C10.2733 14 10.5 14.2267 10.5 14.5C10.5 14.7733 10.2733 15 10 15Z"
                      fill={activeTab === "tours" ? "#28A745" : "#282828"}
                    />
                  </svg>
                  تورهای من
                </TabsTrigger>
                <TabsTrigger
                  value="transactions"
                  className={`flex items-center justify-center p-2  ${
                    activeTab === "transactions"
                      ? "text-[#28A745]"
                      : "text-[#282828]"
                  }`}
                >
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-[5px]"
                  >
                    <path
                      d="M14.6667 10.5C14.6667 13.08 12.58 15.1667 10 15.1667L10.7 14"
                      stroke={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M1.33337 6.50004C1.33337 3.92004 3.42004 1.83337 6.00004 1.83337L5.30004 3.00004"
                      stroke={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M9.48047 2.33337H13.1865C13.7844 2.33337 13.957 2.41971 14.0195 2.48181C14.0774 2.53932 14.1564 2.69199 14.165 3.20642H8.50195C8.51058 2.69155 8.58963 2.53921 8.64746 2.48181C8.70223 2.42746 8.84086 2.35459 9.27539 2.33728L9.48047 2.33337Z"
                      fill={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                      stroke={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                    />
                    <path
                      d="M14.167 4.87329V6.03345C14.167 6.62373 14.0807 6.79107 14.0195 6.85181C13.957 6.91391 13.7844 7.00024 13.1865 7.00024H9.48047C8.88311 7.00024 8.71017 6.9139 8.64746 6.85181C8.58627 6.79107 8.50002 6.62375 8.5 6.03345V4.87329H14.167Z"
                      fill={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                      stroke={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                    />
                    <path
                      d="M2.81384 10H6.5199C7.11775 10 7.29033 10.0863 7.35291 10.1484C7.41073 10.2059 7.4898 10.3586 7.49841 10.873H1.83533C1.84395 10.3582 1.923 10.2058 1.98083 10.1484C2.04342 10.0863 2.21603 10 2.81384 10Z"
                      fill={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                      stroke={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                    />
                    <path
                      d="M1.66671 12.04C1.48004 12.04 1.33337 12.1867 1.33337 12.3734V13.04V13.7C1.33337 14.8734 1.62671 15.1667 2.81337 15.1667H6.52004C7.70671 15.1667 8.00004 14.8734 8.00004 13.7V13.04V12.3734C8.00004 12.1867 7.85337 12.04 7.66671 12.04H1.66671Z"
                      fill={
                        activeTab === "transactions" ? "#28A745" : "#282828"
                      }
                    />
                  </svg>
                  تراکنش‌ها
                </TabsTrigger>
              </div>
            </Tabs>
            <div className="mx-1 mt-4 border border-[#00000040]"></div>
          </div>

          <div className="space-y-4 ">
            {activeTab === "profile" && <ProfileContent data={data?.data} />}
            {activeTab === "tours" && <ToursContent tours={userTours} />}
            {activeTab === "transactions" && <TransactionsContent />}
          </div>
        </main>
      </div>
    </div>
  );
}

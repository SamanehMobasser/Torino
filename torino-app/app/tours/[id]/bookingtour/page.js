"use client";

import { useState, useRef, useEffect } from "react";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Calendar } from "react-multi-date-picker";
import { useParams, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useBasket } from "@/app/context/BasketContext";

export default function TourBooking() {
  const { addToBasket } = useBasket();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id: tourId } = useParams();
  const [tourData, setTourData] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    nationalCode: "",
    birthDate: "",
    gender: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  // بارگذاری داده‌های تور
  useEffect(() => {
    const fetchTourData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:6500/tour/${tourId}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("تور موردنظر یافت نشد");
        const data = await res.json();
        setTourData(data);
      } catch (error) {
        console.error("Error fetching tour data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTourData();
  }, [tourId]);

  // بستن تقویم هنگام کلیک خارج
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const validateForm = (data) => {
    const errors = {};
    const persianRegex = /^[\u0600-\u06FF\s]+$/;
    if (!persianRegex.test(data.fullName) || !data.fullName.trim())
      errors.fullName = "نام و نام خانوادگی باید فقط حروف فارسی باشد.";
    if (!/^\d{10}$/.test(data.nationalCode))
      errors.nationalCode = "کد ملی باید 10 رقم باشد.";
    if (!data.birthDate) errors.birthDate = "لطفاً تاریخ تولد را انتخاب کنید.";
    if (!["male", "female"].includes(data.gender))
      errors.gender = "لطفاً جنسیت را انتخاب کنید.";
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleDateChange = (date) => {
    setFormData((prev) => ({ ...prev, birthDate: date }));
    setErrors((prev) => ({ ...prev, birthDate: "" }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const userCookie = localStorage.getItem("torinoUser");
    if (!userCookie) {
      alert("لطفاً ابتدا وارد حساب خود شوید.");
      return;
    }

    const currentUser = JSON.parse(userCookie);
    const token = currentUser?.token;
    if (!token) {
      alert("توکن نامعتبر است.");
      return;
    }

    try {
      setLoading(true);

      // مرحله اول: آپدیت پروفایل کاربر
      await fetch("http://localhost:6500/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          nationalId: formData.nationalCode,
          birthDate: formData.birthDate,
          gender: formData.gender,
        }),
      });

      // مرحله دوم: افزودن به سبد خرید
      await fetch(`http://localhost:6500/basket/${tourData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // مرحله سوم: ثبت سفارش
      await fetch("http://localhost:6500/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          tourId: tourData.id,
          ...formData, // اطلاعات مسافر
        }),
      });

      // مرحله چهارم: invalidate کوئری برای /user/tours
      await queryClient.invalidateQueries(["user-tours"]);

      // مرحله پنجم: ریدایرکت
      router.push("/user?tab=tours");
    } catch (err) {
      console.error("خطا:", err);
      alert("مشکلی پیش آمد");
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <div>در حال بارگذاری...</div>;
  if (!tourData) return <div>تور موردنظر یافت نشد.</div>;

  const durationDays =
    Math.ceil(
      (new Date(tourData.endDate) - new Date(tourData.startDate)) /
        (1000 * 60 * 60 * 24)
    ) || 0;
  const durationNights = durationDays > 0 ? durationDays - 1 : 0;

  return (
    <div className="flex flex-col-reverse md:flex-row-reverse gap-6 p-6 bg-[#FFFFFF] md:bg-[#F4F4F4] min-h-screen justify-center">
      {/* اطلاعات تور */}
      <div className="w-full h-[228px] md:w-[307px] bg-[#FFFFFF] p-6 rounded-lg shadow-md border border-[#00000033] flex flex-col justify-between md:mb-[250px]">
        <div className="flex justify-between items-center mb-2">
          <p className="text-[#000000] text-[24px] font-yekan-bold font-semibold">
            {tourData.title}
          </p>
          <p className="text-[#282828] text-[16px] font-vazir font-[400]">
            {durationDays} روز و {durationNights} شب
          </p>
        </div>

        <div className="border-t border-dashed border-gray-300 my-2"></div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-[#282828] text-[16px] font-vazir font-[400]">
            قیمت نهایی:
          </span>
          <p className="text-[#009ECA] text-[24px] font-vazir-medium">
            {tourData.price.toLocaleString("fa-IR")}{" "}
            <span className="text-[14px] font-vazir text-[#282828CC]">
              تومان
            </span>
          </p>
        </div>

        <button
          onClick={handleSubmit}
          type="button"
          className="w-full bg-[#28A745] text-[#FFFFFF] text-[18px] md:text-[24px] p-2 rounded-md hover:bg-green-700 font-vazir"
        >
          ثبت و خرید نهایی
        </button>
      </div>

      {/* فرم مشخصات مسافر */}
      <div className="w-full md:w-2/3 bg-[#FFFFFF] p-6 rounded-lg shadow-md border border-[#00000033] h-auto desk:h-[228px] md:mb-[250px] mb-0">
        <div className="flex items-center gap-x-2 mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C9.38 2 7.25 4.13 7.25 6.75C7.25 9.32 9.26 11.4 11.88 11.49C11.96 11.48 12.04 11.48 12.1 11.49C12.12 11.49 12.13 11.49 12.15 11.49C12.16 11.49 12.16 11.49 12.17 11.49C14.73 11.4 16.74 9.32 16.75 6.75C16.75 4.13 14.62 2 12 2Z"
              fill="#171717"
            />
            <path
              d="M17.08 14.15C14.29 12.29 9.73996 12.29 6.92996 14.15C5.65996 15 4.95996 16.15 4.95996 17.38C4.95996 18.61 5.65996 19.75 6.91996 20.59C8.31996 21.53 10.16 22 12 22C13.84 22 15.68 21.53 17.08 20.59C18.34 19.74 19.04 18.6 19.04 17.36C19.03 16.13 18.34 14.99 17.08 14.15Z"
              fill="#171717"
            />
          </svg>
          <h2 className="text-[24px] text-[#000000] font-vazir font-[400]">
            مشخصات مسافر
          </h2>
        </div>
        <form className="flex flex-wrap justify-center gap-4 md:gap-8">
          <div className="h-[50px] w-[262px]">
            <input
              type="text"
              name="fullName"
              value={formData.fullName || ""}
              onChange={(e) => {
                const value = e.target.value;

                // فقط حروف فارسی/انگلیسی و فاصله مجاز است
                const regex = /^[\u0600-\u06FFa-zA-Z\s]*$/;
                const containsNumber = /[0-9\u06F0-\u06F9]/.test(value);

                if (
                  value.length <= 100 &&
                  regex.test(value) &&
                  !containsNumber
                ) {
                  setFormData({ ...formData, fullName: value });
                  setErrors((prev) => ({ ...prev, fullName: "" }));
                } else {
                  setErrors((prev) => ({
                    ...prev,
                    fullName: "فقط حروف مجاز است و حداکثر 100 کاراکتر",
                  }));
                }
              }}
              placeholder="نام و نام خانوادگی"
              className={`h-[50px] w-full p-2 border rounded-md text-[14px] text-[#282828] font-yekan-regular ${
                errors.fullName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* کد ملی */}
          <div className="h-[50px] w-[262px]">
            <input
              type="text"
              name="nationalCode"
              value={formData.nationalCode || ""}
              onChange={(e) => {
                const value = e.target.value;

                // فقط اعداد انگلیسی یا فارسی مجاز
                const numeric = value.replace(/[^\d\u06F0-\u06F9]/g, "");
                setFormData({ ...formData, nationalCode: numeric });

                if (numeric.length === 10) {
                  setErrors((prev) => ({ ...prev, nationalCode: "" }));
                } else {
                  setErrors((prev) => ({
                    ...prev,
                    nationalCode: "کد ملی باید دقیقاً 10 رقم باشد",
                  }));
                }
              }}
              placeholder="کد ملی"
              className={`h-[50px] w-full p-2 border rounded-md text-[14px] text-[#282828] font-yekan-regular ${
                errors.nationalCode ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.nationalCode && (
              <p className="text-red-500 text-xs mt-1">{errors.nationalCode}</p>
            )}
          </div>

          <div className="h-[50px] w-[262px] z-20" ref={wrapperRef}>
            <div
              onClick={() => setIsOpen(!isOpen)}
              className={`h-[50px] w-full p-2 border rounded-md cursor-pointer flex items-center ${
                errors.birthDate ? "border-red-500" : "border-gray-300"
              }`}
            >
              <span
                className={`${
                  formData.birthDate
                    ? "text-[14px] text-[#282828] font-yekan-regular"
                    : "text-gray-400 font-yekan-regular"
                }`}
              >
                {formData.birthDate || "تاریخ تولد"}
              </span>
            </div>
            {isOpen && (
              <Calendar
                value={formData.birthDate || null}
                onChange={(date) => {
                  const isoDate = date ? date.format("YYYY-MM-DD") : "";
                  handleDateChange(isoDate);
                  setIsOpen(false);
                }}
                calendar={persian}
                locale={persian_fa}
                format="YYYY-MM-DD"
                minDate={new Date(1941, 2, 21)}
                maxDate={new Date()}
                yearsRange={[1320, new Date().getFullYear()]}
                className="mt-1 w-full z-10"
              />
            )}
            {errors.birthDate && (
              <p className="text-red-500 text-xs mt-1">{errors.birthDate}</p>
            )}
          </div>
          {/* {جنسیت } */}
          <div className="h-[50px] w-[262px]">
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={`h-[50px] w-full p-2 border rounded-md text-[14px] text-[#00000080] font-yekan-regular ${
                errors.gender ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">جنسیت</option>
              <option value="male">مرد</option>
              <option value="female">زن</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

// "use client";

// import { useState, useRef, useEffect } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { useQueryClient } from "@tanstack/react-query";
// import { useBasket } from "@/app/context/BasketContext";
// import PassengerForm from "@/app/components/PassengerForm";
// import PassengerForm from "@/components/PassengerForm";

// export default function TourBooking() {
//   const { addToBasket } = useBasket();
//   const router = useRouter();
//   const queryClient = useQueryClient();
//   const { id: tourId } = useParams();
//   const [tourData, setTourData] = useState(null);
//   const [formData, setFormData] = useState({
//     fullName: "",
//     nationalCode: "",
//     birthDate: "",
//     gender: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const wrapperRef = useRef(null);

//   // بارگذاری داده‌های تور
//   useEffect(() => {
//     const fetchTourData = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(`http://localhost:6500/tour/${tourId}`, {
//           cache: "no-store",
//         });
//         if (!res.ok) throw new Error("تور موردنظر یافت نشد");
//         const data = await res.json();
//         setTourData(data);
//       } catch (error) {
//         console.error("Error fetching tour data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTourData();
//   }, [tourId]);

//   const validateForm = (data) => {
//     const errors = {};
//     const persianRegex = /^[\u0600-\u06FF\s]+$/;
//     if (!persianRegex.test(data.fullName) || !data.fullName.trim())
//       errors.fullName = "نام و نام خانوادگی باید فقط حروف فارسی باشد.";
//     if (!/^\d{10}$/.test(data.nationalCode))
//       errors.nationalCode = "کد ملی باید 10 رقم باشد.";
//     if (!data.birthDate) errors.birthDate = "لطفاً تاریخ تولد را انتخاب کنید.";
//     if (!["male", "female"].includes(data.gender))
//       errors.gender = "لطفاً جنسیت را انتخاب کنید.";
//     return errors;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   const handleDateChange = (date) => {
//     setFormData((prev) => ({ ...prev, birthDate: date }));
//     setErrors((prev) => ({ ...prev, birthDate: "" }));
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   // اعتبارسنجی فرم
//   //   const errors = validateForm(formData);
//   //   if (Object.keys(errors).length > 0) {
//   //     setErrors(errors);
//   //     return;
//   //   }

//   //   const userCookie = localStorage.getItem("torinoUser");
//   //   if (!userCookie) {
//   //     alert("لطفاً ابتدا وارد حساب خود شوید.");
//   //     return;
//   //   }

//   //   const currentUser = JSON.parse(userCookie);
//   //   const token = currentUser?.token;
//   //   if (!token) {
//   //     alert("توکن نامعتبر است.");
//   //     return;
//   //   }

//   //   try {
//   //     setLoading(true);

//   //     // مرحله 1: آپدیت پروفایل
//   //     const profileRes = await fetch("http://localhost:6500/user/profile", {
//   //       method: "PUT",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       body: JSON.stringify({
//   //         fullName: formData.fullName,
//   //         nationalId: formData.nationalCode,
//   //         birthDate: formData.birthDate,
//   //         gender: formData.gender,
//   //       }),
//   //     });
//   //     if (!profileRes.ok) {
//   //       const errData = await profileRes.json();
//   //       throw new Error(errData.message || "خطا در به‌روزرسانی پروفایل");
//   //     }

//   //     // مرحله 2: افزودن به سبد خرید
//   //     const basketRes = await fetch(`http://localhost:6500/basket/${tourData.id}`, {
//   //       method: "PUT",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //     });
//   //     if (!basketRes.ok) {
//   //       const errData = await basketRes.json();
//   //       throw new Error(errData.message || "خطا در افزودن به سبد خرید");
//   //     }

//   //     // مرحله 3: ثبت سفارش
//   //         await fetch("http://localhost:6500/order", {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       body: JSON.stringify({
//   //         tourId: tourData.id,
//   //         ...formData, // اطلاعات مسافر
//   //       }),
//   //     });
//   //     if (!orderRes.ok) {
//   //       const errorData = await orderRes.json();
//   //       throw new Error(errorData.message || "خطا در ثبت سفارش");
//   //     }

//   //     // invalidate کوئری‌ها
//   //     await queryClient.invalidateQueries(["user-tours"]);
//   //     await queryClient.invalidateQueries(["user-transactions"]);
//   //     await queryClient.invalidateQueries(["user-data"]);

//   //     // به‌روزرسانی سبد خرید
//   //     addToBasket(tourData);

//   //     // ریدایرکت به تب تراکنش‌ها
//   //     router.push("/user?tab=transactions");
//   //   } catch (err) {
//   //     console.error("خطا:", err);
//   //     alert(err.message || "مشکلی پیش آمد، لطفاً دوباره تلاش کنید.");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//    const handleSubmit = async (e) => {
//     e.preventDefault();

//     const userCookie = localStorage.getItem("torinoUser");
//     if (!userCookie) {
//       alert("لطفاً ابتدا وارد حساب خود شوید.");
//       return;
//     }

//     const currentUser = JSON.parse(userCookie);
//     const token = currentUser?.token;
//     if (!token) {
//       alert("توکن نامعتبر است.");
//       return;
//     }

//     try {
//       setLoading(true);

//       // مرحله اول: آپدیت پروفایل کاربر
//       await fetch("http://localhost:6500/user/profile", {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           fullName: formData.fullName,
//           nationalId: formData.nationalCode,
//           birthDate: formData.birthDate,
//           gender: formData.gender,
//         }),
//       });

//       // مرحله دوم: افزودن به سبد خرید
//       await fetch(`http://localhost:6500/basket/${tourData.id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       // مرحله سوم: ثبت سفارش
//       await fetch("http://localhost:6500/order", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           tourId: tourData.id,
//           ...formData, // اطلاعات مسافر
//         }),
//       });

//       // مرحله چهارم: invalidate کوئری برای /user/tours
//       await queryClient.invalidateQueries(["user-tours"]);

//       // مرحله پنجم: ریدایرکت
//       router.push("/user?tab=tours");
//     } catch (err) {
//       console.error("خطا:", err);
//       alert("مشکلی پیش آمد");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <div>در حال بارگذاری...</div>;
//   if (!tourData) return <div>تور موردنظر یافت نشد.</div>;

//   const durationDays =
//     Math.ceil(
//       (new Date(tourData.endDate) - new Date(tourData.startDate)) /
//         (1000 * 60 * 60 * 24)
//     ) || 0;
//   const durationNights = durationDays > 0 ? durationDays - 1 : 0;

//   return (
//     <div className="flex flex-col-reverse md:flex-row-reverse gap-6 p-6 bg-[#FFFFFF] md:bg-[#F4F4F4] min-h-screen justify-center">
//       {/* اطلاعات تور */}
//       <div className="w-full h-[228px] md:w-[307px] bg-[#FFFFFF] p-6 rounded-lg shadow-md border border-[#00000033] flex flex-col justify-between md:mb-[250px]">
//         <div className="flex justify-between items-center mb-2">
//           <p className="text-[#000000] text-[24px] font-yekan-bold font-semibold">
//             {tourData.title}
//           </p>
//           <p className="text-[#282828] text-[16px] font-vazir font-[400]">
//             {durationDays} روز و {durationNights} شب
//           </p>
//         </div>

//         <div className="border-t border-dashed border-gray-300 my-2"></div>

//         <div className="flex justify-between items-center mb-4">
//           <span className="text-[#282828] text-[16px] font-vazir font-[400]">
//             قیمت نهایی:
//           </span>
//           <p className="text-[#009ECA] text-[24px] font-vazir-medium">
//             {tourData.price.toLocaleString("fa-IR")}{" "}
//             <span className="text-[14px] font-vazir text-[#282828CC]">
//               تومان
//             </span>
//           </p>
//         </div>

//         <button
//           onClick={handleSubmit}
//           type="button"
//           className="w-full bg-[#28A745] text-[#FFFFFF] text-[18px] md:text-[24px] p-2 rounded-md hover:bg-green-700 font-vazir"
//         >
//           ثبت و خرید نهایی
//         </button>
//       </div>

//       {/* فرم مشخصات مسافر */}
//       <PassengerForm
//         formData={formData}
//         setFormData={setFormData}
//         errors={errors}
//         setErrors={setErrors}
//         isOpen={isOpen}
//         setIsOpen={setIsOpen}
//         wrapperRef={wrapperRef}
//         handleChange={handleChange}
//         handleDateChange={handleDateChange}
//       />
//     </div>
//   );
// }

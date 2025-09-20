"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Select from "react-select";
import { useGetTours } from "@/core/services/queries";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Calendar } from "react-multi-date-picker";
import { useRouter } from "next/navigation";
import useCityList from "@/app/hooks/useCityList";
import toast, { Toaster } from "react-hot-toast";
import ReserveButton from "@/components/atoms/ReserveButton";

// استایل‌های مشترک
const customStyles = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "#fff",
    borderRadius: "8px",
    border: "none",
    boxShadow: "none",
    padding: "4px 8px",
    minHeight: "40px",
    cursor: "pointer",
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    backgroundColor: isSelected ? "#e6f4ea" : isFocused ? "#f2f2f2" : "#fff",
    color: "#282828",
    fontSize: "14px",
    padding: "8px",
    borderBottom: "1px solid #D9D9D9",
    fontFamily: "iransans",
    cursor: "pointer",
  }),
  menu: (base) => ({
    ...base,
    maxHeight: "auto",
    overflowY: "hidden",
    zIndex: 20,
  }),
  placeholder: (base) => ({
    ...base,
    color: "#00000080",
    fontSize: "16px",
    fontFamily: "iransans",
    "@media(min-width: 768px)": {
      fontSize: "20px",
      color: "#2C2C2C",
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: "#282828",
    fontSize: "14px",
    fontFamily: "iransans",
  }),
  dropdownIndicator: () => ({
    display: "none",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "0 6px",
  }),
};

const formatOptionLabel = (data, { context }) => {
  if (context === "menu") {
    return (
      <div className="flex items-center gap-2">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.9999 11.1917C11.4358 11.1917 12.5999 10.0276 12.5999 8.59167C12.5999 7.15573 11.4358 5.99167 9.9999 5.99167C8.56396 5.99167 7.3999 7.15573 7.3999 8.59167C7.3999 10.0276 8.56396 11.1917 9.9999 11.1917Z"
            stroke="#282828"
          />
          <path
            d="M3.01675 7.07501C4.65842 -0.14166 15.3501 -0.133326 16.9834 7.08334C17.9417 11.3167 15.3084 14.9 13.0001 17.1167C11.3251 18.7333 8.67508 18.7333 6.99175 17.1167C4.69175 14.9 2.05842 11.3083 3.01675 7.07501Z"
            stroke="#282828"
          />
        </svg>
        <span>{data.label}</span>
      </div>
    );
  } else {
    return <span>{data.label}</span>;
  }
};

export default function SearchForm() {
  const router = useRouter();
  const [query, setQuery] = useState({
    originId: null,
    destinationId: null,
    startDate: "",
    endDate: "",
  });
  const [calendarKey, setCalendarKey] = useState(0);
  const { origins, destinations, loading: citiesLoading } = useCityList();
  const cleanedQuery = useMemo(
    () => ({
      originId: query.originId?.value || "",
      destinationId: query.destinationId?.value || "",
      startDate: query.startDate || "",
      endDate: query.endDate || "",
    }),
    [query]
  );
  const {
    data,
    isLoading: toursLoading,
    error,
    refetch,
  } = useGetTours(cleanedQuery, { enabled: false });
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState([]);
  const [tours, setTours] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef(null);
  const calendarRef = useRef(null);

  // مدیریت کلیک خارج از کادر برای بستن
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // به‌روزرسانی تورها
  useEffect(() => {
    console.log("داده‌های خام API:", data);
    if (error) {
      console.error("خطای API:", error);
      toast.error("خطا در دریافت تورها. لطفاً دوباره تلاش کنید.", {
        position: "top-right",
        style: { fontFamily: "iransans", direction: "rtl" },
      });
      setTours([]);
      setShowResults(false);
    } else if (data?.data?.length) {
      setTours(data.data);
      console.log("تورهای به‌روزرسانی‌شده:", data.data);
      setShowResults(true);
    } else {
      setTours([]);
      console.log("هیچ توری دریافت نشد");
      setShowResults(false);
    }
  }, [data, error]);

  const originOptions = origins.map((city) => ({
    value: city.id,
    label: city.name,
  }));

  const destinationOptions = destinations.map((city) => ({
    value: city.id,
    label: city.name,
  }));

  const loading = citiesLoading || toursLoading;

  const submitHandler = async (e) => {
    e.preventDefault();
    console.log("cleanedQuery:", cleanedQuery);

    if (
      !query.originId ||
      !query.destinationId ||
      !query.startDate ||
      !query.endDate
    ) {
      toast.error("لطفاً مبدا، مقصد و تاریخ را انتخاب کنید.", {
        position: "top-right",
        style: { fontFamily: "iransans", direction: "rtl" },
      });
      setShowResults(false);
      return;
    }

    try {
      const { data: freshData } = await refetch();
      // پاسخ API مستقیماً آرایه است، نه شی با فیلد data
      console.log("پاسخ کامل API:", freshData);

      if (!freshData || freshData.length === 0) {
        console.log("هیچ توری دریافت نشد");
        setShowResults(false);
        return;
      }

      console.log("تورها:", freshData);
      console.log("اولین تور:", freshData[0]);

      // حالا می‌توانید تورها را در state ذخیره کنید
      setTours(freshData);
      setShowResults(true);
    } catch (error) {
      console.error("خطا در refetch:", error);
      toast.error("خطا در دریافت تورها. لطفاً دوباره تلاش کنید.", {
        position: "top-right",
        style: { fontFamily: "iransans", direction: "rtl" },
      });
      setShowResults(false);
    }
  };

  // هندلر تغییر سلکت‌ها
  const selectHandler = (field) => (selectedOption) => {
    setQuery((prev) => ({ ...prev, [field]: selectedOption }));
    setShowResults(false);
  };

  const formatDateObj = (dateInput) => {
    if (!dateInput) return "";

    let date;
    if (typeof dateInput === "string") {
      date = new Date(dateInput);
    } else if (
      typeof dateInput === "object" &&
      typeof dateInput.toDate === "function"
    ) {
      date = dateInput.toDate();
    } else if (
      typeof dateInput === "object" &&
      dateInput.year &&
      dateInput.month &&
      dateInput.day
    ) {
      date = new Date(
        dateInput.year,
        dateInput.month.number - 1,
        dateInput.day
      );
    }

    if (date && !isNaN(date)) {
      return date.toISOString().split("T")[0];
    }
    return "";
  };

  const handleChange = (newValue) => {
    console.log("Selected dates:", newValue);
    setValue(newValue);
    const start = newValue && newValue[0] ? formatDateObj(newValue[0]) : "";
    const end = newValue && newValue[1] ? formatDateObj(newValue[1]) : "";

    setQuery((prev) => ({
      ...prev,
      startDate: start,
      endDate: end,
    }));
    setShowResults(false);
  };
  const goToTourPage = (tourId) => {
    router.push(`/tours/${tourId}`);
  };

  useEffect(() => {
    const handleClickOutsideCalendar = (event) => {
      const isInsideCalendar =
        calendarRef.current?.contains(event.target) ||
        event.target.closest(".rmdp-wrapper") || // خود تقویم
        event.target.closest(".rmdp-day"); // سلول‌های روز

      if (!isInsideCalendar) {
        console.log(
          "Clicked outside calendar (closing) -",
          event.type,
          event.target
        );
        setIsOpen(false);
      } else {
        console.log("Clicked inside calendar, keeping open");
      }
    };

    document.addEventListener("pointerdown", handleClickOutsideCalendar);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutsideCalendar);
    };
  }, []);

  return (
    <form onSubmit={submitHandler}>
      <Toaster />
      <section className="w-full max-w-5xl mx-auto px-4 mt-6 relative">
        {/* ساختار موبایل */}
        <div className="flex flex-col gap-4 md:hidden">
          <div className="flex gap-4">
            <div className="flex items-center gap-2 flex-1 border border-gray-300 rounded-lg px-3 py-2">
              <svg
                width="18"
                height="19"
                viewBox="0 0 18 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.99991 10.5725C10.2923 10.5725 11.3399 9.5248 11.3399 8.23246C11.3399 6.94011 10.2923 5.89246 8.99991 5.89246C7.70757 5.89246 6.65991 6.94011 6.65991 8.23246C6.65991 9.5248 7.70757 10.5725 8.99991 10.5725Z"
                  stroke="black"
                  strokeOpacity="0.5"
                  strokeWidth="1.5"
                />
                <path
                  d="M2.71503 6.8675C4.19253 0.372502 13.815 0.380002 15.285 6.875C16.1475 10.685 13.7775 13.91 11.7 15.905C10.1925 17.36 7.80753 17.36 6.29253 15.905C4.22253 13.91 1.85253 10.6775 2.71503 6.8675Z"
                  stroke="black"
                  strokeOpacity="0.5"
                  strokeWidth="1.5"
                />
              </svg>
              <div className="flex-1">
                <Select
                  name="originId"
                  options={originOptions}
                  value={query.originId}
                  onChange={selectHandler("originId")}
                  placeholder="مبدا"
                  styles={customStyles}
                  isSearchable={false}
                  formatOptionLabel={formatOptionLabel}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 flex-1 border border-gray-300 rounded-lg px-3 py-2">
              <svg
                width="19"
                height="19"
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17 9.5C17 5.36 13.64 2 9.5 2C5.36 2 2 5.36 2 9.5C2 13.64 5.36 17 9.5 17"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.49995 2.75H7.24995C5.78745 7.13 5.78745 11.87 7.24995 16.25H6.49995"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.75 2.75C12.4775 4.94 12.845 7.22 12.845 9.5"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.75 12.5V11.75C4.94 12.4775 7.22 12.845 9.5 12.845"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.75 7.24995C7.13 5.78745 11.87 5.78745 16.25 7.24995"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.15 16.55C15.4755 16.55 16.55 15.4755 16.55 14.15C16.55 12.8245 15.4755 11.75 14.15 11.75C12.8245 11.75 11.75 12.8245 11.75 14.15C11.75 15.4755 12.8245 16.55 14.15 16.55Z"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 17L16.25 16.25"
                  stroke="#808080"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex-1">
                <Select
                  name="destinationId"
                  options={destinationOptions}
                  value={query.destinationId}
                  onChange={selectHandler("destinationId")}
                  placeholder="مقصد"
                  styles={customStyles}
                  isSearchable={false}
                  formatOptionLabel={formatOptionLabel}
                />
              </div>
            </div>
          </div>
          <div className="relative">
            <div
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-2 cursor-pointer w-full"
            >
              <svg
                width="20"
                height="21"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.6665 2.16666V4.66666"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.3335 2.16666V4.66666"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.9165 8.075H17.0832"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.5 7.58334V14.6667C17.5 17.1667 16.25 18.8333 13.3333 18.8333H6.66667C3.75 18.8333 2.5 17.1667 2.5 14.6667V7.58334C2.5 5.08334 3.75 3.41667 6.66667 3.41667H13.3333C16.25 3.41667 17.5 5.08334 17.5 7.58334Z"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.0791 11.9167H13.0866"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.0791 14.4167H13.0866"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.99607 11.9167H10.0036"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.99607 14.4167H10.0036"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.91209 11.9167H6.91957"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.91209 14.4167H6.91957"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[#00000080] font-iransans text-[16px]">
                تاریخ
              </span>
            </div>
            {isOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                className="mt-2 z-[1000] absolute max-w-[300px]"
              >
                <Calendar
                  value={value}
                  onChange={handleChange}
                  range
                  locale={persian_fa}
                  calendar={persian}
                  position="bottom"
                />
              </div>
            )}
          </div>
          <div className="relative">
            <input
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-iransans rounded-[16px] py-3 transition"
              value="جستجو"
            />
            {/* کادر نتایج برای موبایل */}
            {showResults && (
              <div
                className="fixed inset-0 bg-black bg-opacity-30 z-[999]"
                onClick={() => setShowResults(false)}
              />
            )}
            {showResults && tours.length > 0 && (
              <div
                ref={resultsRef}
                className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full md:w-[600px] max-h-[70vh] bg-white border border-[#0000001F] rounded-[10px] shadow-[0_4px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-300 overflow-y-auto z-[999] p-4"
              >
                {tours.map((tour) => (
                  <div
                    key={tour.id}
                    className="p-4 border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <h4 className="font-semibold text-base font-iransans">
                      {tour.title}
                    </h4>
                    <p className="text-sm text-gray-600 font-iransans">
                      از {tour.origin.name} به {tour.destination.name}
                    </p>
                    <p className="text-sm text-gray-600 font-iransans">
                      تاریخ شروع:{" "}
                      {new Date(tour.startDate).toLocaleDateString("fa-IR")} |
                      تاریخ پایان:{" "}
                      {new Date(tour.endDate).toLocaleDateString("fa-IR")}
                    </p>
                    <p className="text-sm text-green-600 font-iransans">
                      قیمت: {tour.price.toLocaleString("fa-IR")} تومان
                    </p>
                    <ReserveButton onClick={() => goToTourPage(tour.id)} />
                  </div>
                ))}
              </div>
            )}
            {showResults && !loading && !error && tours.length === 0 && (
              <div
                ref={resultsRef}
                className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full md:w-[600px] bg-white border border-[#0000001F] rounded-[10px] shadow-[0_4px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-300 p-4 z-50"
              >
                <p className="text-center text-gray-600 font-iransans">
                  هیچ توری برای این مبدا، مقصد و بازه زمانی یافت نشد.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ساختار دسکتاپ */}
        <div className="hidden md:flex flex-row items-center justify-between gap-4 border border-[#00000026] backdrop-blur-[15px] rounded-xl px-[18px] py-4 mt-4 relative">
          <div className="flex items-center gap-2 w-[218px]">
            <svg
              width="18"
              height="19"
              viewBox="0 0 18 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.99991 10.5725C10.2923 10.5725 11.3399 9.5248 11.3399 8.23246C11.3399 6.94011 10.2923 5.89246 8.99991 5.89246C7.70757 5.89246 6.65991 6.94011 6.65991 8.23246C6.65991 9.5248 7.70757 10.5725 8.99991 10.5725Z"
                stroke="black"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <path
                d="M2.71503 6.8675C4.19253 0.372502 13.815 0.380002 15.285 6.875C16.1475 10.685 13.7775 13.91 11.7 15.905C10.1925 17.36 7.80753 17.36 6.29253 15.905C4.22253 13.91 1.85253 10.6775 2.71503 6.8675Z"
                stroke="black"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
            </svg>
            <div className="flex-1">
              <Select
                options={originOptions}
                value={query.originId}
                onChange={selectHandler("originId")}
                placeholder="مبدا"
                styles={customStyles}
                isSearchable={false}
                formatOptionLabel={formatOptionLabel}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 w-[218px]">
            <div className="w-[1px] h-[56px] bg-[#00000033]" />
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 9.5C17 5.36 13.64 2 9.5 2C5.36 2 2 5.36 2 9.5C2 13.64 5.36 17 9.5 17"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.49995 2.75H7.24995C5.78745 7.13 5.78745 11.87 7.24995 16.25H6.49995"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11.75 2.75C12.4775 4.94 12.845 7.22 12.845 9.5"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2.75 12.5V11.75C4.94 12.4775 7.22 12.845 9.5 12.845"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2.75 7.24995C7.13 5.78745 11.87 5.78745 16.25 7.24995"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14.15 16.55C15.4755 16.55 16.55 15.4755 16.55 14.15C16.55 12.8245 15.4755 11.75 14.15 11.75C12.8245 11.75 11.75 12.8245 11.75 14.15C11.75 15.4755 12.8245 16.55 14.15 16.55Z"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17 17L16.25 16.25"
                stroke="#808080"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex-1">
              <Select
                options={destinationOptions}
                value={query.destinationId}
                onChange={selectHandler("destinationId")}
                placeholder="مقصد"
                styles={customStyles}
                isSearchable={false}
                formatOptionLabel={formatOptionLabel}
              />
            </div>
          </div>
          <div className="relative">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-[1px] h-[56px] bg-[#00000033]" />
              <svg
                width="18"
                height="19"
                viewBox="0 0 18 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.6665 2.16666V4.66666"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.3335 2.16666V4.66666"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.9165 8.075H17.0832"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.5 7.58334V14.6667C17.5 17.1667 16.25 18.8333 13.3333 18.8333H6.66667C3.75 18.8333 2.5 17.1667 2.5 14.6667V7.58334C2.5 5.08334 3.75 3.41667 6.66667 3.41667H13.3333C16.25 3.41667 17.5 5.08334 17.5 7.58334Z"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.0791 11.9167H13.0866"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.0791 14.4167H13.0866"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.99607 11.9167H10.0036"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.99607 14.4167H10.0036"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.91209 11.9167H6.91957"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.91209 14.4167H6.91957"
                  stroke="#2C2C2C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="text-[#2C2C2C] font-iransans text-[20px]"
                onClick={() => setIsOpen((prev) => !prev)}
              >
                تاریخ
              </span>
            </div>
            {isOpen && (
              <div
                ref={calendarRef}
                onClick={(e) => e.stopPropagation()}
                className="absolute top-full mt-2 z-[999] max-w-[300px] transition-opacity duration-200"
              >
                <Calendar
                  value={value}
                  onChange={handleChange}
                  range
                  locale={persian_fa}
                  calendar={persian}
                  position="bottom"
                />
              </div>
            )}
          </div>
          <div className="relative">
            <input
              type="submit"
              className="w-[190px] h-[51px] rounded-[16px] bg-green-600 text-white font-iransans text-[16px] font-semibold cursor-pointer hover:bg-green-700 transition"
              value="جستجو"
            />
            {/* کادر نتایج برای دسکتاپ */}
            {showResults && (
              <div
                className="fixed inset-0 bg-black bg-opacity-30 z-50"
                onClick={() => setShowResults(false)}
              />
            )}
            {showResults && tours.length > 0 && (
              <div
                ref={resultsRef}
                className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full md:w-[600px] max-h-[70vh] bg-white border border-[#0000001F] rounded-[10px] shadow-[0_4px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-300 overflow-y-auto z-50 p-4"
              >
                {tours.map((tour) => (
                  <div
                    key={tour.id}
                    className="p-4 border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <h4 className="font-semibold text-base font-iransans">
                      {tour.title}
                    </h4>
                    <p className="text-sm text-gray-600 font-iransans">
                      از {tour.origin.name} به {tour.destination.name}
                    </p>
                    <p className="text-sm text-gray-600 font-iransans">
                      تاریخ شروع:{" "}
                      {new Date(tour.startDate).toLocaleDateString("fa-IR")} |
                      تاریخ پایان:{" "}
                      {new Date(tour.endDate).toLocaleDateString("fa-IR")}
                    </p>
                    <p className="text-sm text-green-600 font-iransans">
                      قیمت: {tour.price.toLocaleString("fa-IR")} تومان
                    </p>
                    <ReserveButton onClick={() => goToTourPage(tour.id)} />
                  </div>
                ))}
              </div>
            )}
            {showResults && !loading && !error && tours.length === 0 && (
              <div
                ref={resultsRef}
                className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full md:w-[600px] bg-white border border-[#0000001F] rounded-[10px] shadow-[0_4px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-300 p-4 z-50"
              >
                <p className="text-center text-gray-600 font-iransans">
                  هیچ توری برای این مبدا، مقصد و بازه زمانی یافت نشد.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </form>
  );
}

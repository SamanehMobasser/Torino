"use client";

import React from "react";

export default function SearchSection() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 mt-6">
      {/* ساختار موبایل */}
      <div className="flex flex-col gap-4 md:hidden">
        {/* ردیف مقصد و مبدا کنار هم (مقصد اول سمت راست) */}
        <div className="flex gap-4">
          {/* مبدا*/}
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
                stroke-opacity="0.5"
                stroke-width="1.5"
              />
              <path
                d="M2.71503 6.8675C4.19253 0.372502 13.815 0.380002 15.285 6.875C16.1475 10.685 13.7775 13.91 11.7 15.905C10.1925 17.36 7.80753 17.36 6.29253 15.905C4.22253 13.91 1.85253 10.6775 2.71503 6.8675Z"
                stroke="black"
                stroke-opacity="0.5"
                stroke-width="1.5"
              />
            </svg>

            <span className="text-gray-700 font-iransans">مبدا</span>
          </div>

          {/* مقصد */}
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
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6.49995 2.75H7.24995C5.78745 7.13 5.78745 11.87 7.24995 16.25H6.49995"
                stroke="#808080"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M11.75 2.75C12.4775 4.94 12.845 7.22 12.845 9.5"
                stroke="#808080"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M2.75 12.5V11.75C4.94 12.4775 7.22 12.845 9.5 12.845"
                stroke="#808080"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M2.75 7.24995C7.13 5.78745 11.87 5.78745 16.25 7.24995"
                stroke="#808080"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M14.15 16.55C15.4755 16.55 16.55 15.4755 16.55 14.15C16.55 12.8245 15.4755 11.75 14.15 11.75C12.8245 11.75 11.75 12.8245 11.75 14.15C11.75 15.4755 12.8245 16.55 14.15 16.55Z"
                stroke="#808080"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17 17L16.25 16.25"
                stroke="#808080"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <span className="text-gray-700 font-iransans">مقصد</span>
          </div>
        </div>

        {/* تاریخ */}
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2">
          <svg
            width="18"
            height="19"
            viewBox="0 0 18 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 2V4.25"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 2V4.25"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.625 7.3175H15.375"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.75 6.875V13.25C15.75 15.5 14.625 17 12 17H6C3.375 17 2.25 15.5 2.25 13.25V6.875C2.25 4.625 3.375 3.125 6 3.125H12C14.625 3.125 15.75 4.625 15.75 6.875Z"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11.771 10.775H11.7778"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11.771 13.025H11.7778"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.99661 10.775H9.00335"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.99661 13.025H9.00335"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.22073 10.775H6.22747"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.22073 13.025H6.22747"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <span className="text-gray-700 font-iransans">تاریخ</span>
        </div>

        {/* دکمه جستجو */}
        <button
          type="button"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-iransans rounded-[16px] py-3 transition"
        >
          جستجو
        </button>
      </div>

      {/* ساختار دسکتاپ */}
      <div className="hidden md:flex flex-row items-center justify-between gap-4 border border-[#00000026] blur-15 rounded-xl pr-[18px] pl-[10px] py-4 mt-[1rem]">
        {/* مبدا */}
        <div className="flex items-center gap-2">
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
              stroke-opacity="0.5"
              stroke-width="1.5"
            />
            <path
              d="M2.71503 6.8675C4.19253 0.372502 13.815 0.380002 15.285 6.875C16.1475 10.685 13.7775 13.91 11.7 15.905C10.1925 17.36 7.80753 17.36 6.29253 15.905C4.22253 13.91 1.85253 10.6775 2.71503 6.8675Z"
              stroke="black"
              stroke-opacity="0.5"
              stroke-width="1.5"
            />
          </svg>

          <span className="text-gray-700 font-iransans text-[20px]">مبدا</span>
        </div>

        {/* مقصد */}
        <div className="flex items-center gap-1 ">
          <div className="w-[1px] h-[56px] bg-[#00000033] mx-1" />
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
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.49995 2.75H7.24995C5.78745 7.13 5.78745 11.87 7.24995 16.25H6.49995"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11.75 2.75C12.4775 4.94 12.845 7.22 12.845 9.5"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.75 12.5V11.75C4.94 12.4775 7.22 12.845 9.5 12.845"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.75 7.24995C7.13 5.78745 11.87 5.78745 16.25 7.24995"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14.15 16.55C15.4755 16.55 16.55 15.4755 16.55 14.15C16.55 12.8245 15.4755 11.75 14.15 11.75C12.8245 11.75 11.75 12.8245 11.75 14.15C11.75 15.4755 12.8245 16.55 14.15 16.55Z"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M17 17L16.25 16.25"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span className="text-gray-700 font-iransans text-[20px]">مقصد</span>
        </div>

        {/* تاریخ */}
        <div className="flex items-center gap-1">
          <div className="w-[1px] h-[56px] bg-[#00000033] mx-1" />
          <svg
            width="18"
            height="19"
            viewBox="0 0 18 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 2V4.25"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 2V4.25"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.625 7.3175H15.375"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.75 6.875V13.25C15.75 15.5 14.625 17 12 17H6C3.375 17 2.25 15.5 2.25 13.25V6.875C2.25 4.625 3.375 3.125 6 3.125H12C14.625 3.125 15.75 4.625 15.75 6.875Z"
              stroke="#808080"
              stroke-width="1.5"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11.771 10.775H11.7778"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11.771 13.025H11.7778"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.99661 10.775H9.00335"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.99661 13.025H9.00335"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.22073 10.775H6.22747"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.22073 13.025H6.22747"
              stroke="#808080"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <span className="text-gray-700 font-iransans text-[20px]">تاریخ</span>
        </div>

        {/* دکمه جستجو */}
        <button
          type="button"
          className="bg-green-600 hover:bg-green-700 text-white font-iransans transition text-[20px]"
          style={{
            width: "190px",
            height: "51px",
            borderRadius: "20px",
          }}
        >
          جستجو
        </button>
      </div>
    </section>
  );
}

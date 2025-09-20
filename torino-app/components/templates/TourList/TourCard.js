"use client";

import React from "react";
import ReserveButton from "@/components/atoms/ReserveButton";

export default function TourCard({
  imageSrc,
  location,
  description,
  price,
  currency = "تومان",
  onReserve,
  onClick,
}) {
  // تبدیل عدد به رشته فارسی و جدا کردن سه‌رقمی با کامای استاندارد
  const formattedPrice = price
    .toLocaleString("en-US") // جداکننده سه‌رقمی با کامای پایین
    .replace(/\d/g, (d) => String.fromCharCode(d.charCodeAt(0) + 1728)); // تبدیل اعداد به فارسی

  return (
    <div className="w-[327px] md:w-[278px] h-[280px] border border-[#0000001F] rounded-[10px] shadow-[0_4px_8px_rgba(0,0,0,0.15)] bg-white flex flex-col overflow-hidden hover:shadow-[0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-300 ">
      {/* تصویر تور */}
      <img
        src={imageSrc}
        alt={location}
        className="w-full h-[159px] object-cover transition-transform duration-300 group-hover:scale-105 "
      />

      {/* محتوای تور */}
      <div className="flex flex-col flex-1  px-4 pb-4  ">
        <h3 className="font-yekan-regular text-[22px]  text-[#000000] pt-[10px]">
          {location}
        </h3>
        <p className="font-yekan-regular text-[14px] text-[#282828B3] mt-1 flex-1 line-clamp-2">
          {description}
        </p>

        {/* خط جداکننده */}
        <div className="border-t border-[#D9D9D9] my-2" />

        {/* قیمت و دکمه */}
        <div
          className="flex items-center justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          <ReserveButton
            onClick={onReserve}
            className="bg-[#28A745] text-white font-yekan-regular text-[15px] rounded-[4px] px-3 py-1.5 w-[99px] h-[29px] transition-colors hover:bg-green-700"
            رزرو
          />
          <div className="flex items-baseline gap-1 ">
            <span className="font-vazir text-[16px] text-[#009ECA]">
              {formattedPrice}
            </span>
            <span className="font-vazir text-[12px]  text-[#282828CC]">
              {currency}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import React from "react";

export default function ReserveButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#28A745] text-white font-yekan-regular text-[15px] rounded-[4px] px-3 py-1.5 w-[99px] h-[29px] transition-colors hover:bg-green-700"
    >
      رزرو
    </button>
  );
}
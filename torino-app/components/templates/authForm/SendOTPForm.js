"use client";

import { useState } from "react";
import { useSendOtp } from "@/core/services/mutations";
import { isValidate } from "@/core/utils/validation";
import toast from "react-hot-toast";
import { X } from "lucide-react";

function SendOTPForm({ mobile, setMobile, setStep, setIsOpen }) {
  const [error, setError] = useState("");
  const { isPending, mutate } = useSendOtp();

  const normalizeMobile = (mobile) => {
    if (!mobile) return "";
    let m = mobile.trim();
    if (m.startsWith("0")) return m;
    if (m.startsWith("98")) return "0" + m.slice(2);
    return "0" + m;
  };

  const sendOTPHandler = (e) => {
    e.preventDefault();
    if (isPending) return;

    if (!isValidate(mobile)) return setError("شماره موبایل معتبر نیست");
    setError("");

    const normalized = normalizeMobile(mobile);

    mutate(
      { mobile: normalized },
      {
        onSuccess: (data) => {
          console.log("Received OTP:", data?.data?.code);
          toast.success(`${data?.data?.message}`);
          toast(`کد OTP: ${data?.data?.code}`, { duration: 5000 });
          setStep(2); // رفتن به مرحله وارد کردن OTP
        },
        onError: (err) => {
          console.log(err);
          toast.error("خطا در ارسال کد تایید!");
        },
      }
    );
  };

  return (
    <div className="relative w-[358px] md:w-[571px] h-[362px] bg-[#FFFFFF] shadow-[0_4px_10px_rgba(0,0,0,0.25)] rounded-[20px] p-6 flex flex-col justify-between md:p-8 mx-auto">
      {/* دکمه بستن */}
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-4 left-4 text-gray-500 hover:text-gray-800"
      >
        <X size={24} />
      </button>

      {/* عنوان */}
      <h4 className="text-[22px] md:text-[28px] font-yekan-bold text-[#282828] text-center mt-4 md:mt-0">
        ورود به تورینو
      </h4>

      <form
        onSubmit={sendOTPHandler}
        className="flex flex-col items-center gap-6 md:gap-8 mt-6 w-full"
      >
        <label className="self-start font-yekan-regular text-[16px] text-[#000000]">
          شماره موبایل خود را وارد کنید
        </label>

        <input
          type="text"
          placeholder="۰۹۱۲*******"
          className="h-[54px] w-[278px] md:w-[491px] border border-black/25 rounded-[6px] px-4 text-right  placeholder-rtl"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          style={{ direction: "ltr" }}
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          className="h-[54px] w-[278px] md:w-[491px] bg-[#28A745] text-white text-[18px] font-vazir-medium rounded-[6px] mt-2 hover:bg-green-600 transition"
        >
          ارسال کد تایید
        </button>
      </form>
    </div>
  );
}

export default SendOTPForm;

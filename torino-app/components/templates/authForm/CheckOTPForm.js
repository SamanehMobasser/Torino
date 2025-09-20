

"use client";

import { useCheckOtp, useSendOtp } from "@/core/services/mutations";
import { useState, useContext, useEffect } from "react";
import OtpInput from "react18-input-otp";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { setCookie } from "@/core/utils/cookie";
import { toPersianDigits } from "@/core/utils/formatNumber";
import { AuthContext } from "@/components/partials/provider/AuthProvider";

function CheckOTPForm({ mobile, setIsOpen, setStep, onSuccess }) {
  const [code, setCode] = useState("");
  const { isPending, mutate } = useCheckOtp();
  const { mutate: resendOtp } = useSendOtp();
  const router = useRouter();
  const { setUser } = useContext(AuthContext);

  // ⏱ تایمر
  const [timer, setTimer] = useState(180);

  // useEffect(() => {
  //   if (timer > 0) {
  //     const interval = setInterval(() => {
  //       setTimer((prev) => prev - 1);
  //     }, 1000);
  //     return () => clearInterval(interval);
  //   }
  // }, [timer]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (otp) => setCode(otp);

  const checkOtpHandler = (e) => {
    e.preventDefault();
    if (isPending) return;

    if (!code || code.length !== 6) {
      toast.error("لطفاً کد ۶ رقمی را وارد کنید.");
      return;
    }

    mutate(
      { code: String(code), mobile },
      {
        onSuccess: (response) => {
          const { accessToken, user, refreshToken } = response?.data || {};
          if (accessToken && user?.mobile && refreshToken) {
            setCookie("accessToken", accessToken, 30);
            setCookie("refreshToken", refreshToken, 365);
            setCookie(
              "torinoUser",
              JSON.stringify({ mobile: user.mobile }),
              30
            );

            setUser(user);
            toast.success("ورود با موفقیت انجام شد!");
            setIsOpen(false);
            setStep(1);
            if (onSuccess) onSuccess(user.mobile, accessToken);
          } else {
            toast.error("خطا در دریافت اطلاعات ورود.");
          }
        },
        onError: (error) => {
          toast.error(
            error.response?.data?.message ||
              "کد OTP نامعتبر است یا خطایی رخ داده."
          );
        },
      }
    );
  };

  // 📩 ارسال مجدد OTP
  // const handleResend = () => {
  //   if (timer > 0) return;
  //   resendOtp(
  //     { mobile },
  //     {
  //       onSuccess: (data) => {
  //         toast.success("کد جدید ارسال شد!");
  //         setTimer(60); // ریست تایمر
  //       },
  //       onError: () => {
  //         toast.error("مشکلی در ارسال مجدد پیش آمد.");
  //       },
  //     }
  //   );
  // };

const handleResend = () => {
  if (timer > 0) return;
  resendOtp(
    { mobile },
    {
      onSuccess: (data) => {
        console.log("Received OTP (Resend):", data?.data?.code);
        toast.success("کد جدید ارسال شد!");
        if (data?.data?.code) {
          toast(`کد OTP: ${data?.data?.code}`, { duration: 5000 });
        } else {
          console.warn("No OTP code received in response");
          toast.error("کد OTP دریافت نشد. لطفاً دوباره تلاش کنید.");
        }
        setTimer(60);
      },
      onError: (err) => {
        console.error("Resend OTP Error:", err);
        toast.error(err.response?.data?.message || "مشکلی در ارسال مجدد پیش آمد.");
      },
    }
  );
};

  return (
    <div className="relative w-[358px] md:w-[571px] h-[400px] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.25)] rounded-[20px] p-6 flex flex-col justify-between md:p-8 mx-auto">
      {/* دکمه برگشت */}
      <button
        onClick={() => setStep(1)}
        className="absolute top-4 left-4 text-gray-500 hover:text-gray-800"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.57 5.93L3.5 12L9.57 18.07"
            stroke="#171717"
            stroke-width="1.5"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M20.4999 12H3.66992"
            stroke="#171717"
            stroke-width="1.5"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <h4 className="text-[22px] md:text-[28px] text-[#282828] font-yekan-bold text-center mt-4 md:mt-0">
        کد تایید را وارد کنید
      </h4>

      <form
        onSubmit={checkOtpHandler}
        className="flex flex-col items-center gap-6 md:gap-8 mt-6"
      >
        <label className="self-start font-yekan-regular text-[14px] md:text-[16px] text-[#282828]">
          کد تایید به شماره موبایل {toPersianDigits(mobile)} ارسال شد
        </label>

        <div style={{ direction: "ltr" }}>
          <OtpInput
            value={code}
            onChange={handleChange}
            numInputs={6}
            inputStyle={{
              border: "1px solid rgba(0, 0, 0, 0.25)",
              borderRadius: "6px",
              width: "50px",
              height: "50px",
              margin: "5px",
            }}
          />
        </div>

        {/* دکمه ورود */}
        <button
          type="submit"
          className="font-vazir-medium h-[54px] w-[278px] md:w-[491px] bg-[#28A745] text-white rounded-[6px] mt-2"
          disabled={isPending || code.length !== 6}
        >
          {isPending ? "در حال پردازش..." : "ورود به تورینو"}
        </button>

        {/* ارسال مجدد کد */}
        <button
          type="button"
          onClick={handleResend}
          disabled={timer > 0}
          className={`text-sm mt-2 font-yekan-regular ${
            timer > 0
              ? "text-[#282828] text-[12px] font-vazir cursor-not-allowed"
              : "text-blue-600"
          }`}
        >
          {timer > 0
            ? ` ${toPersianDigits(timer)} تا ارسال مجدد کد`
            : "ارسال مجدد کد"}
        </button>
      </form>
    </div>
  );
}

export default CheckOTPForm;

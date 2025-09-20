"use client";

import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import ModalContainer from "@/components/partials/container/ModalContainer";
import SendOTPForm from "./SendOTPForm";
import CheckOTPForm from "./CheckOTPForm";
import { AuthContext } from "@/components/partials/provider/AuthProvider";

function AuthForm() {
  const [mobile, setMobile] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const { user } = useContext(AuthContext);

  // بررسی لاگین قبلی از localStorage
  useEffect(() => {
    if (user && user.mobile) {
      setMobile(user.mobile);
    } else {
      setMobile("");
      localStorage.removeItem("torinoUser"); // پاک کردن localStorage در صورت عدم لاگین
    }
  }, [user]);

  // بعد از OTP موفق
  const handleLoginSuccess = (mobileNumber) => {
    setMobile(mobileNumber);
    localStorage.setItem(
      "torinoUser",
      JSON.stringify({ mobile: mobileNumber })
    );
    setIsOpen(false);
    router.push("/profile");
  };
  // اگر کاربر لاگین است، شماره موبایل نمایش داده شود
  if (user && user.mobile) {
    return <span className="text-green-600 font-medium">{mobile}</span>;
  }

  return (
    <div>
      {/* دکمه برای دسکتاپ */}
      <button
        onClick={() => setIsOpen(true)}
        className="text-sm font-yekan-regular hidden md:flex items-center gap-1 cursor-pointer border-2 border-green-600 px-4 py-1 rounded-lg text-torinoGreen"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2C9.38 2 7.25 4.13 7.25 6.75C7.25 9.32 9.26 11.4 11.88 11.49C11.96 11.48 12.04 11.48 12.1 11.49C12.12 11.49 12.13 11.49 12.15 11.49C12.16 11.49 12.16 11.49 12.17 11.49C14.73 11.4 16.74 9.32 16.75 6.75C16.75 4.13 14.62 2 12 2Z"
            fill="#28A745"
          />
          <path
            d="M17.08 14.15C14.29 12.29 9.73996 12.29 6.92996 14.15C5.65996 15 4.95996 16.15 4.95996 17.38C4.95996 18.61 5.65996 19.75 6.91996 20.59C8.31996 21.53 10.16 22 12 22C13.84 22 15.68 21.53 17.08 20.59C18.34 19.74 19.04 18.6 19.04 17.36C19.03 16.13 18.34 14.99 17.08 14.15Z"
            fill="#28A745"
          />
        </svg>
        ورود | ثبت نام
      </button>
      {/* آیکن برای موبایل */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-1 rounded-[8px] hover:opacity-80 transition-all duration-200 md:hidden"
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.5"
            y="0.5"
            width="39"
            height="39"
            rx="7.5"
            stroke="#28A745"
          />
          <path
            d="M19.6799 22.62L22.2399 20.06L19.6799 17.5"
            stroke="#28A745"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 20.0601H22.17"
            stroke="#28A745"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 12C24.42 12 28 15 28 20C28 25 24.42 28 20 28"
            stroke="#28A745"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {/* Modal OTP Steps */}
      {step === 1 && (
        <ModalContainer isOpen={isOpen} setIsOpen={setIsOpen}>
          <SendOTPForm
            mobile={mobile}
            setMobile={setMobile}
            setStep={setStep} // 👈 درست شد
            setIsOpen={setIsOpen} // 👈 اینم اضافه کن تا بستن درست کار کنه
          />
        </ModalContainer>
      )}

      {step === 2 && (
        <ModalContainer isOpen={isOpen} setIsOpen={setIsOpen}>
          <CheckOTPForm
            mobile={mobile}
            setStep={setStep}
            setIsOpen={setIsOpen}
            onSuccess={(mobileNumber, receivedToken) => {
              setMobile(mobileNumber);
              setIsLoggedIn(true);
              localStorage.setItem(
                "torinoUser",
                JSON.stringify({ mobile: mobileNumber, token: receivedToken })
              );
            }}
          />
        </ModalContainer>
      )}
    </div>
  );
}

export default AuthForm;

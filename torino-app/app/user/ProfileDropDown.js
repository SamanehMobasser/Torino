"use client";

import { useEffect, useState, useRef, useContext } from "react";
import { useGetUserData } from "@/core/services/queries";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, User, Phone } from "lucide-react";
import toast from "react-hot-toast";
import { getCookie, removeCookie } from "@/core/utils/cookie";
import { toPersianDigits } from "@/core/utils/formatNumber";
import { AuthContext } from "@/components/partials/provider/AuthProvider";

function ProfileDropDown() {
  const { data, isPending, error } = useGetUserData();
  const [mobile, setMobile] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef(null);
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    const userData = getCookie("torinoUser");
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setMobile(parsedUser.mobile);
      } catch (error) {
        console.error("[ProfileDropDown] Error parsing torinoUser:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (data?.data?.mobile) {
      setMobile(data.data.mobile);
    }
  }, [data]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDropdownToggle = (e) => {
    e.preventDefault();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    // پاک کردن کوکی‌ها
    logout();
    toast.success("با موفقیت از حساب کاربری خارج شدید.");
    router.push("/");
  };

  // if (isPending)
  //   return (
  //     <div className="text-gray-400 animate-pulse">در حال بارگذاری...</div>
  //   );

  if (error)
    return <div className="text-red-500">خطا در دریافت اطلاعات کاربر</div>;

  return (
    <div className="relative dropdown-container">
      {mobile && (
        <div ref={dropdownRef}>
          <button
            onClick={handleDropdownToggle}
            className="dropdown-button flex items-center gap-2 font-vazir-medium text-[#28A745] text-sm md:text-lg hover:bg-white-100 px-3 py-2 rounded-md transition"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-green-600"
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
            <span>{toPersianDigits(mobile)}</span>
            <ChevronDown
              size={20}
              className={`transform transition-transform ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isDropdownOpen && (
            <div className="dropdown-menu font-vazir-medium absolute right-0 mt-2 lg:w-[246px] lg:h-[151px] bg-white shadow-lg pb-2 z-[1000] rounded-[11px]">
              <div
                className="dropdown-item flex items-center gap-2 rounded-tl-[11px] rounded-tr-[11px]
                w-full md:w-[246px] 
                px-4 py-2 
                text-gray-700 bg-[#F4F4F4] 
                text-[14px] md:text-[16px]"
              >
                <div className="w-6 h-6 md:w-10 md:h-5 flex items-center justify-center rounded-full bg-[#C9C3C3]">
                  <Phone
                    size={16}
                    color="#696969"
                    fill="#696969"
                    stroke="#696969"
                  />
                </div>
                <span className="md:w-[246px] text-[#10411B]">
                  {toPersianDigits(mobile)}
                </span>
              </div>

              <a
                onClick={() => router.push("/user?tab=profile")}
                className="dropdown-item flex items-center gap-2 px-4 py-2 text-gray-700 text-[12px] md:text-[14px] hover:bg-gray-100"
              >
                <User size={18} />
                اطلاعات حساب کاربری
              </a>

              <div className="border-t border-[rgba(0,0,0,0.12)] md:mx-3"></div>

              <button
                onClick={handleLogout}
                className="dropdown-item flex items-center gap-2 px-4 py-2 text-red-500 text-[12px] md:text-[14px] hover:bg-gray-100 w-full text-right"
              >
                <LogOut size={18} />
                خروج از حساب کاربری
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ProfileDropDown;

"use client";

import { useState, useEffect, useContext } from "react";
import { Menu } from "lucide-react";
import Image from "next/image";
import AuthForm from "@/components/templates/authForm";
import ProfileDropDown from "@/app/user/ProfileDropDown";
import { getCookie } from "@/core/utils/cookie";
import { AuthContext } from "@/components/partials/provider/AuthProvider";
import Link from "next/link";

export default function HeaderBeforeLogin() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user } = useContext(AuthContext);

  return (
    <header
      className="w-full h-[56px] md:h-[74px] mx-auto bg-white relative"
      style={{ maxWidth: 1440 }}
    >
      <div className="w-full flex flex-row-reverse justify-between items-center my-2">
        {/* دکمه‌های ورود و ثبت‌نام از AuthForm (دکمه موبایل) */}
        <div className="flex items-center md:hidden">
          {user ? <ProfileDropDown /> : <AuthForm />}
        </div>

        <div className="max-w-7xl mx-auto flex items-center justify-between w-full px-4">
          <div className="flex items-center gap-12">
            {/* لوگو */}
            <div className="flex-shrink-0 hidden md:block">
              <Image
                src="/image/logo.svg"
                alt="لوگو تورینو"
                width={140}
                height={40}
              />
            </div>

            {/* منوها (دسکتاپ) */}
            <nav className="hidden md:flex items-center gap-6 font-yekan-regular text-sm">
              <Link href="/" className="hover:text-green-600 transition">
                صفحه اصلی
              </Link>
              <Link  href="/" className="hover:text-green-600 transition">
                خدمات گردشگری
              </Link>
              <Link  href="/" className="hover:text-green-600 transition">
                درباره ما
              </Link>
              <Link  href="/" className="hover:text-green-600 transition">
                تماس با ما
              </Link>
            </nav>
          </div>

          {/* دکمه ورود دسکتاپ از AuthForm */}
          <div className="hidden md:block">
            {user ? <ProfileDropDown /> : <AuthForm />}
          </div>
        </div>
        {/* دکمه همبرگر برای موبایل */}
        {!menuOpen && (
          <button
            className="text-gray-700 z-50 md:hidden px-2"
            onClick={() => setMenuOpen(true)}
            aria-label="باز کردن منو"
          >
            <Menu size={24} />
          </button>
        )}

        {/* منوی کناری (موبایل) */}
        {menuOpen && (
          <>
            <aside className="fixed top-0 right-0 w-[209px] h-screen bg-white shadow-lg p-4 z-40 flex flex-col gap-4 rounded-[12px]">
              <nav className="mt-4 flex flex-col gap-3 font-yekan-regular space-y-4">
                <li className="flex items-center gap-2">
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.36 5.04667L9.51999 2.36C8.47333 1.62667 6.86666 1.66667 5.85999 2.44667L2.51999 5.05333C1.85333 5.57333 1.32666 6.64 1.32666 7.48V12.08C1.32666 13.78 2.70666 15.1667 4.40666 15.1667H11.5933C13.2933 15.1667 14.6733 13.7867 14.6733 12.0867V7.56667C14.6733 6.66667 14.0933 5.56 13.36 5.04667ZM8.49999 12.5C8.49999 12.7733 8.27333 13 7.99999 13C7.72666 13 7.49999 12.7733 7.49999 12.5V10.5C7.49999 10.2267 7.72666 10 7.99999 10C8.27333 10 8.49999 10.2267 8.49999 10.5V12.5Z"
                      fill="#28A745"
                    />
                  </svg>
                  <a href="#">صفحه اصلی</a>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.57326 13.1667L7.69327 12.22C7.85993 12.08 8.13993 12.08 8.31327 12.22L9.4266 13.1667C9.6866 13.3 10.0066 13.1667 10.0999 12.8867L10.3133 12.2467C10.3666 12.0934 10.3133 11.8667 10.1999 11.7534L9.1066 10.6534C9.0266 10.5734 8.9666 10.42 8.9666 10.3134V9.08003C8.9666 8.80003 9.17326 8.6667 9.43326 8.77337L11.6666 9.73337C12.0333 9.89337 12.3399 9.69337 12.3399 9.29337V8.67337C12.3399 8.35337 12.0999 7.98003 11.7999 7.85337L9.17326 6.72003C9.05993 6.67337 8.97327 6.53337 8.97327 6.41337V5.03337C8.97327 4.58003 8.63993 4.0467 8.23993 3.84003C8.09326 3.7667 7.9266 3.7667 7.77993 3.84003C7.37327 4.04003 7.0466 4.58003 7.0466 5.03337V6.41337C7.0466 6.53337 6.95327 6.67337 6.8466 6.72003L4.21993 7.85337C3.9266 7.98003 3.67993 8.35337 3.67993 8.67337V9.29337C3.67993 9.69337 3.97993 9.89337 4.35327 9.73337L6.5866 8.77337C6.83993 8.66003 7.05327 8.80003 7.05327 9.08003V10.3134C7.05327 10.4267 6.9866 10.58 6.91327 10.6534L5.79993 11.7467C5.6866 11.86 5.63326 12.0867 5.6866 12.24L5.89993 12.88C5.99327 13.1667 6.3066 13.3 6.57326 13.1667Z"
                      stroke="#282828"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.99992 15.1667H9.99992C13.3333 15.1667 14.6666 13.8334 14.6666 10.5V6.50004C14.6666 3.16671 13.3333 1.83337 9.99992 1.83337H5.99992C2.66659 1.83337 1.33325 3.16671 1.33325 6.50004V10.5C1.33325 13.8334 2.66659 15.1667 5.99992 15.1667Z"
                      stroke="#282828"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <a href="#">خدمات گردشگری</a>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.21997 7.16661V9.83327C2.21997 11.1666 2.88664 11.8333 4.21997 11.8333H5.1733C5.41997 11.8333 5.66664 11.9066 5.87997 12.0333L7.82664 13.2533C9.50664 14.3066 10.8866 13.5399 10.8866 11.5599V5.43994C10.8866 3.45327 9.50664 2.69327 7.82664 3.74661L5.87997 4.96661C5.66664 5.09327 5.41997 5.16661 5.1733 5.16661H4.21997C2.88664 5.16661 2.21997 5.83327 2.21997 7.16661Z"
                      stroke="#171717"
                    />
                    <path
                      d="M12.8867 5.83337C14.0734 7.41337 14.0734 9.58671 12.8867 11.1667"
                      stroke="#171717"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <a href="#">درباره ما</a>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.6466 12.72C14.6466 12.96 14.5933 13.2067 14.4799 13.4467C14.3666 13.6867 14.2199 13.9134 14.0266 14.1267C13.6999 14.4867 13.3399 14.7467 12.9333 14.9134C12.5333 15.08 12.0999 15.1667 11.6333 15.1667C10.9533 15.1667 10.2266 15.0067 9.45992 14.68C8.69325 14.3534 7.92659 13.9134 7.16659 13.36C6.39992 12.8 5.67325 12.18 4.97992 11.4934C4.29325 10.8 3.67325 10.0734 3.11992 9.31337C2.57325 8.55337 2.13325 7.79337 1.81325 7.04004C1.49325 6.28004 1.33325 5.55337 1.33325 4.86004C1.33325 4.40671 1.41325 3.97337 1.57325 3.57337C1.73325 3.16671 1.98659 2.79337 2.33992 2.46004C2.76659 2.04004 3.23325 1.83337 3.72659 1.83337C3.91325 1.83337 4.09992 1.87337 4.26659 1.95337C4.43992 2.03337 4.59325 2.15337 4.71325 2.32671L6.25992 4.50671C6.37992 4.67337 6.46659 4.82671 6.52659 4.97337C6.58659 5.11337 6.61992 5.25337 6.61992 5.38004C6.61992 5.54004 6.57325 5.70004 6.47992 5.85337C6.39325 6.00671 6.26659 6.16671 6.10659 6.32671L5.59992 6.85337C5.52659 6.92671 5.49325 7.01337 5.49325 7.12004C5.49325 7.17337 5.49992 7.22004 5.51325 7.27337C5.53325 7.32671 5.55325 7.36671 5.56659 7.40671C5.68659 7.62671 5.89325 7.91337 6.18659 8.26004C6.48659 8.60671 6.80659 8.96004 7.15325 9.31337C7.51325 9.66671 7.85992 9.99337 8.21325 10.2934C8.55992 10.5867 8.84659 10.7867 9.07325 10.9067C9.10659 10.92 9.14659 10.94 9.19325 10.96C9.24659 10.98 9.29992 10.9867 9.35992 10.9867C9.47325 10.9867 9.55992 10.9467 9.63325 10.8734L10.1399 10.3734C10.3066 10.2067 10.4666 10.08 10.6199 10C10.7733 9.90671 10.9266 9.86004 11.0933 9.86004C11.2199 9.86004 11.3533 9.88671 11.4999 9.94671C11.6466 10.0067 11.7999 10.0934 11.9666 10.2067L14.1733 11.7734C14.3466 11.8934 14.4666 12.0334 14.5399 12.2C14.6066 12.3667 14.6466 12.5334 14.6466 12.72Z"
                      stroke="#282828"
                      strokeMiterlimit="10"
                    />
                  </svg>
                  <a href="#">تماس با ما</a>
                </li>
              </nav>
            </aside>
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-[2px]-sm z-30"
              onClick={() => setMenuOpen(false)}
            />
          </>
        )}
      </div>
    </header>
  );
}

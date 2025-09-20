"use client";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-none">
      {/* Border-top اول با عرض کامل صفحه */}
      <div className="w-full border-t mt-[3rem] border-[#00000040]"></div>

      {/* ظرف محتوای اصلی با عرض هماهنگ با WhyTorino */}
      <div className="w-full max-w-[327px] sm:max-w-[640px] md:max-w-[1280px] mx-auto px-[1rem] md:px-[18px] py-6 flex flex-col gap-6">
        {/* DIV اول: ویژگی‌ها */}
        <div className="flex flex-col gap-4 w-full">
          <div className="flex flex-col gap-6 md:flex-row justify-between">
            {/* ویژگی 1: بصرفه‌ترین قیمت */}
            <div className="flex items-center gap-4 mt-[20px] sm:mt-0 md:flex-row md:items-center md:text-center md:w-1/3">
              <svg
                width="72"
                height="64"
                viewBox="0 0 72 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_price)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M36 12C24.6 12 15.3 21.3 15.3 32.7C15.3 44.1 24.6 53.4 36 53.4C47.4 53.4 56.7 44.1 56.7 32.7C56.7 21.3 47.4 12 36 12ZM36 48C27.7 48 21 41.3 21 33C21 24.7 27.7 18 36 18C44.3 18 51 24.7 51 33C51 41.3 44.3 48 36 48ZM36 24C32.1 24 29 27.1 29 31C29 34.9 32.1 38 36 38C39.9 38 43 34.9 43 31C43 27.1 39.9 24 36 24Z"
                    fill="url(#paint0_linear_price)"
                  />
                </g>
                <foreignObject
                  x="-8.87891"
                  y="-11.3029"
                  width="102.121"
                  height="92.4241"
                >
                  <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    style={{
                      backdropFilter: "blur(12px)",
                      clipPath: "url(#bgblur_1_price_clip_path)",
                      height: "100%",
                      width: "100%",
                    }}
                  />
                </foreignObject>
                <path
                  data-figma-bg-blur-radius="24"
                  d="M55.6494 13.1971C62.8802 13.1971 68.7422 19.0591 68.7422 26.2899C68.7421 28.4984 67.4754 30.511 65.4844 31.4667L64.3027 32.0341C61.8908 33.1919 61.8909 36.6261 64.3027 37.7841L65.4844 38.3514C67.4755 39.3072 68.7422 41.3206 68.7422 43.5292C68.7419 50.7598 62.8801 56.621 55.6494 56.621H28.7139C21.4832 56.621 15.6214 50.7598 15.6211 43.5292C15.6211 41.3206 16.8878 39.3072 18.8789 38.3514L20.0605 37.7841C22.4723 36.6261 22.4724 33.192 20.0605 32.0341L18.8789 31.4667C16.8879 30.511 15.6212 28.4984 15.6211 26.2899C15.6211 19.0591 21.4831 13.1971 28.7139 13.1971H55.6494Z"
                  fill="#28A745"
                  fillOpacity="0.35"
                  stroke="url(#paint1_linear_price)"
                  strokeLinecap="round"
                />
                <g filter="url(#filter1_d_price)">
                  <path
                    d="M49.908 27.1827C50.6181 27.8928 50.6181 29.044 49.908 29.754L36.1945 43.4676C35.4845 44.1776 34.3333 44.1776 33.6232 43.4676C32.9132 42.7575 32.9132 41.6063 33.6232 40.8963L47.3367 27.1827C48.0468 26.4727 49.198 26.4727 49.908 27.1827Z"
                    fill="url(#paint2_linear_price)"
                  />
                  <path
                    d="M34.9089 30.0607C33.57 30.0607 32.4846 28.9754 32.4846 27.6365C32.4846 26.2976 33.57 25.2123 34.9089 25.2123C36.2477 25.2123 37.3331 26.2976 37.3331 27.6365C37.3331 28.9754 36.2477 30.0607 34.9089 30.0607Z"
                    fill="url(#paint3_linear_price)"
                  />
                  <path
                    d="M49.4543 44.6062C48.1154 44.6062 47.03 43.5208 47.03 42.1819C47.03 40.8431 48.1154 39.7577 49.4543 39.7577C50.7931 39.7577 51.8785 40.8431 51.8785 42.1819C51.8785 43.5208 50.7931 44.6062 49.4543 44.6062Z"
                    fill="url(#paint4_linear_price)"
                  />
                </g>
                <defs>
                  <clipPath
                    id="bgblur_1_price_clip_path"
                    transform="translate(8.87891 11.3029)"
                  >
                    <path d="M55.6494 13.1971C62.8802 13.1971 68.7422 19.0591 68.7422 26.2899C68.7421 28.4984 67.4754 30.511 65.4844 31.4667L64.3027 32.0341C61.8908 33.1919 61.8909 36.6261 64.3027 37.7841L65.4844 38.3514C67.4755 39.3072 68.7422 41.3206 68.7422 43.5292C68.7419 50.7598 62.8801 56.621 55.6494 56.621H28.7139C21.4832 56.621 15.6214 50.7598 15.6211 43.5292C15.6211 41.3206 16.8878 39.3072 18.8789 38.3514L20.0605 37.7841C22.4723 36.6261 22.4724 33.192 20.0605 32.0341L18.8789 31.4667C16.8879 30.511 15.6212 28.4984 15.6211 26.2899C15.6211 19.0591 21.4831 13.1971 28.7139 13.1971H55.6494Z" />
                  </clipPath>
                  <filter
                    id="filter1_d_price"
                    x="29.2288"
                    y="21.9564"
                    width="32.4171"
                    height="32.4172"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feOffset dx="3.25583" dy="3.25583" />
                    <feGaussianBlur stdDeviation="3.25583" />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.156863 0 0 0 0 0.654902 0 0 0 0 0.270588 0 0 0 0.5 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="BackgroundImageFix"
                      result="effect1_dropShadow_price"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect1_dropShadow_price"
                      result="shape"
                    />
                  </filter>
                  <linearGradient
                    id="paint0_linear_price"
                    x1="20.1015"
                    y1="45.7301"
                    x2="23.0978"
                    y2="4.53753"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#10411B" />
                    <stop offset="1" stopColor="#28A745" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_price"
                    x1="16.1211"
                    y1="13.6971"
                    x2="57.6915"
                    y2="64.7177"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" stopOpacity="0.25" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="paint2_linear_price"
                    x1="42.3449"
                    y1="48.7379"
                    x2="69.1115"
                    y2="22.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id="paint3_linear_price"
                    x1="42.3449"
                    y1="48.7379"
                    x2="69.1115"
                    y2="22.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id="paint4_linear_price"
                    x1="42.3449"
                    y1="48.7379"
                    x2="69.1115"
                    y2="22.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.2" />
                  </linearGradient>
                  <clipPath id="clip0_price">
                    <rect
                      width="36.3635"
                      height="36.3635"
                      fill="white"
                      transform="translate(0 21.4824) rotate(-36.2115)"
                    />
                  </clipPath>
                </defs>
              </svg>
              <div className="flex flex-col gap-1">
                <span className="font-vazir-medium text-[#282828]-500 text-[14px]">
                  بصرفه‌ترین قیمت
                </span>
                <p className="font-vazir font-light text-[12px] text-[#282828]-300">
                  بصرفه‌ترین و ارزان‌ترین قیمت تور را از ما بخواهید.
                </p>
              </div>
            </div>

            {/* ویژگی 2: پشتیبانی */}
            <div className="flex items-center gap-4 md:flex-row md:items-center md:text-center md:w-1/3">
              <svg
                width="71"
                height="64"
                viewBox="0 0 71 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M34.1679 28.6835C35.0762 30.4661 35.0762 32.7997 35.0762 37.4668V41.9648C35.0762 42.4309 35.0762 42.6639 35.0668 42.8608C34.8636 47.1534 31.4295 50.5875 27.1369 50.7908C26.94 50.8001 26.68 50.8001 26.1601 50.8001L26.0267 50.8003C24.3263 50.8111 22.6699 51.342 21.2799 52.3214L21.1915 52.3844L16.8403 55.4924C15.3487 56.5578 13.3885 55.0191 14.0693 53.3172C14.5516 52.1115 13.6637 50.8001 12.3652 50.8001H11.3623C7.89055 50.8001 5.07617 47.9857 5.07617 44.514V37.4668C5.07617 32.7997 5.07617 30.4661 5.98445 28.6835C6.7834 27.1155 8.05823 25.8406 9.62625 25.0417C11.4088 24.1334 13.7424 24.1334 18.4095 24.1334H21.7428C26.4099 24.1334 28.7435 24.1334 30.5261 25.0417C32.0941 25.8406 33.3689 27.1155 34.1679 28.6835Z"
                  fill="url(#paint0_linear_130_1148)"
                />
                <path
                  d="M43.8096 5.90002C47.5349 5.90002 50.359 5.89992 52.6074 6.08362C54.8617 6.2678 56.5815 6.63931 58.0898 7.40784C60.6926 8.73401 62.8085 10.8501 64.1348 13.4528C64.9033 14.961 65.2758 16.681 65.46 18.9352C65.6437 21.1836 65.6426 24.0078 65.6426 27.733V30.8912C65.6426 35.3604 65.6479 37.7022 65.084 39.6256C63.7584 44.1465 60.223 47.6817 55.7021 49.0074C53.7788 49.5714 51.4368 49.567 46.9678 49.567H45.334L44.8438 49.5797C42.3979 49.6888 40.0303 50.4956 38.0234 51.9098L37.8838 52.0074L30.9229 56.9811C28.13 58.976 24.4601 56.0954 25.7344 52.9088C26.3746 51.3082 25.1955 49.567 23.4717 49.567H21.8672C16.0365 49.5669 11.3098 44.84 11.3096 39.0094V27.733C11.3096 24.0078 11.3095 21.1836 11.4932 18.9352C11.6774 16.681 12.0489 14.961 12.8174 13.4528C14.1436 10.8501 16.2597 8.73404 18.8623 7.40784C20.3706 6.63933 22.0905 6.26781 24.3447 6.08362C26.5931 5.89992 29.4173 5.90002 33.1426 5.90002H43.8096Z"
                  fill="#28A745"
                  fillOpacity="0.35"
                  stroke="url(#paint1_linear_130_1148)"
                  strokeLinecap="round"
                />
                <g filter="url(#filter1_d_130_1148)">
                  <path
                    d="M30.4762 27.7333C30.4762 29.2061 29.2822 30.4 27.8095 30.4C26.3367 30.4 25.1428 29.2061 25.1428 27.7333C25.1428 26.2606 26.3367 25.0667 27.8095 25.0667C29.2822 25.0667 30.4762 26.2606 30.4762 27.7333Z"
                    fill="url(#paint2_linear_130_1148)"
                  />
                  <path
                    d="M41.1428 27.7333C41.1428 29.2061 39.9489 30.4 38.4762 30.4C37.0034 30.4 35.8095 29.2061 35.8095 27.7333C35.8095 26.2606 37.0034 25.0667 38.4762 25.0667C39.9489 25.0667 41.1428 26.2606 41.1428 27.7333Z"
                    fill="url(#paint3_linear_130_1148)"
                  />
                  <path
                    d="M49.1428 30.4C50.6156 30.4 51.8095 29.2061 51.8095 27.7333C51.8095 26.2606 50.6156 25.0667 49.1428 25.0667C47.6701 25.0667 46.4762 26.2606 46.4762 27.7333C46.4762 29.2061 47.6701 30.4 49.1428 30.4Z"
                    fill="url(#paint4_linear_130_1148)"
                  />
                </g>
                <defs>
                  <linearGradient
                    id="paint0_linear_130_1148"
                    x1="5.07617"
                    y1="55.844"
                    x2="37.3348"
                    y2="26.6272"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#10411B" />
                    <stop offset="1" stopColor="#28A745" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_130_1148"
                    x1="11.8096"
                    y1="6.40002"
                    x2="62.5116"
                    y2="59.6427"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" stopOpacity="0.25" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="paint2_linear_130_1148"
                    x1="38.7007"
                    y1="31.5362"
                    x2="41.5849"
                    y2="17.4"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id="paint3_linear_130_1148"
                    x1="38.7007"
                    y1="31.5362"
                    x2="41.5849"
                    y2="17.4"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id="paint4_linear_130_1148"
                    x1="38.7007"
                    y1="31.5362"
                    x2="41.5849"
                    y2="17.4"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex flex-col gap-1">
                <span className="font-vazir-medium text-[#282828]-500 text-[14px]">
                  پشتیبانی
                </span>
                <p className="font-vazir font-light text-[12px] text-[#282828]-300">
                  پشتیبانی و همراهی 24 ساعته در تمامی مراحل سفر شما.
                </p>
              </div>
            </div>

            {/* ویژگی 3: رضایت کاربران */}
            <div className="flex items-center gap-4 md:flex-row md:items-center md:text-center md:w-1/3">
              <img src="/image/Group18.svg" alt="Group18" />
              <div className="flex flex-col gap-1">
                <span className="font-vazir-medium text-[#282828]-500 text-[14px]">
                  رضایت کاربران
                </span>
                <p className="font-vazir font-light text-[12px] text-[#282828]-300">
                  رضایت بیش از 10هزار کاربر از تور‌های ما.
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-dashed border-[#00000040] mt-3"></div>
        </div>

        {/* DIV دوم: لینک‌ها (موبایل و دسکتاپ) */}
        <div className="flex flex-col md:flex-row justify-between w-full gap-6">
          {/* سمت چپ: لینک‌ها */}
          <div className="flex flex-col items-start gap-6 w-full md:w-1/2 order-1 md:order-1">
            <div className="flex flex-row justify-between w-full md:justify-start md:gap-12">
              {/* <div className="flex flex-col gap-2">
                <h4 className="font-yekan-bold text-[18px] sm:text-[22px] text-[rgba(40,40,40,1)] mb-[8px] sm:mb-[10px]">
                  تورینو
                </h4>
                {["درباره ما", "تماس با ما", "چرا تورینو", "بیمه مسافرتی"].map(
                  (item, idx) => (
                    <span
                      key={idx}
                      className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                    >
                      {item}
                    </span>
                  )
                )}
              </div> */}
              <div className="flex flex-col gap-2">
                <h4 className="font-yekan-bold text-[18px] sm:text-[22px] text-[rgba(40,40,40,1)] mb-[8px] sm:mb-[10px]">
                  تورینو
                </h4>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  درباره ما
                </Link>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  تماس با ما
                </Link>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  چرا تورینو
                </Link>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  بیمه مسافرتی
                </Link>
              </div>

              {/* <div className="flex flex-col gap-2">
                <h4 className="font-yekan-bold text-[18px] sm:text-[22px] text-[rgba(40,40,40,1)] mb-[8px] sm:mb-[10px]">
                  خدمات مشتریان
                </h4>
                {[
                  "پشتیبانی آنلاین",
                  "راهنمای خرید",
                  "راهنمای استرداد",
                  "پرسش و پاسخ",
                ].map((item, idx) => (
                  <span
                    key={idx}
                    className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                  >
                    {item}
                  </span>
                ))}
              </div> */}

              <div className="flex flex-col gap-2">
                <h4 className="font-yekan-bold text-[18px] sm:text-[22px] text-[rgba(40,40,40,1)] mb-[8px] sm:mb-[10px]">
                  خدمات مشتریان
                </h4>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  پشتیبانی آنلاین
                </Link>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  راهنمای خرید
                </Link>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  راهنمای استرداد
                </Link>
                <Link
                  href="/"
                  className="text-[rgba(40,40,40,1)] text-[14px] sm:text-[16px] font-yekan-regular"
                >
                  پرسش و پاسخ
                </Link>
              </div>
            </div>
          </div>

          {/* سمت راست: لوگو و آیکون‌ها (فقط دسکتاپ) */}
          <div className="flex flex-col items-end gap-6 md:w-1/2 order-2 md:order-2">
            <div className="w-24 h-12 relative hidden md:block">
              <Image
                src="/image/logo.png"
                alt="تورینو"
                fill
                className="object-contain"
              />
            </div>
            <div className="flex items-end gap-1 hidden md:flex">
              <span className="text-[rgba(0,0,0,1)]-400 text-[14px] max-[300px]:text-[10px] font-yekan-regular">
                تلفن پشتیبانی:
              </span>
              <span className="text-[rgba(0,0,0,1)]-400 text-[14px] max-[300px]:text-[10px] font-vazir">
                ۰۲۱-۸۵۷۴
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-6 hidden md:flex">
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/state-airline-.png"
                  alt="ایکن ۱"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/passenger-rights.png"
                  alt="ایکن ۲"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/QR.png"
                  alt="ایکن ۳"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/enamad.png"
                  alt="ایکن ۴"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/nerkhblit.png"
                  alt="ایکن ۵"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* DIV سوم: لوگو و آیکون‌ها (فقط موبایل) */}
        <div className="flex flex-row-reverse justify-between gap-4 md:hidden">
          <div className="flex flex-col gap-2 items-end">
            <div className="w-24 h-12 relative">
              <Image
                src="/image/logo.png"
                alt="تورینو"
                fill
                className="object-contain"
              />
            </div>
            <div className="flex items-end gap-1">
              <span className="text-[rgba(0,0,0,1)]-400 text-[14px] max-[300px]:text-[10px] font-yekan-regular">
                تلفن پشتیبانی:
              </span>
              <span className="text-[rgba(0,0,0,1)]-400 text-[14px] max-[300px]:text-[10px] font-vazir">
                ۰۲۱-۸۵۷۴
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex flex-row gap-2">
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/QR.png"
                  alt="ایکن ۱"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/enamad.png"
                  alt="ایکن ۲"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/nerkhblit.png"
                  alt="ایکن ۳"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-row gap-2">
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden mr-6">
                <img
                  src="/image/state-airline-.png"
                  alt="ایکن ۴"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded overflow-hidden">
                <img
                  src="/image/passenger-rights.png"
                  alt="ایکن ۵"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Border-top آخر با عرض کامل صفحه */}
      <div className="w-full border-t border-[#00000040]">
        <div className="w-full max-w-[327px] sm:max-w-[640px] md:max-w-[1280px] mx-auto px-[1rem] md:px-[18px] text-center font-yekan-regular text-[12px] text-[rgba(0,0,0,1)]-300 mt-2 pt-4 pb-2">
          کلیه حقوق این وب سایت متعلق به تورینو می‌باشد.
        </div>
      </div>
    </footer>
  );
}

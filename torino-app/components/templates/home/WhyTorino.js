
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const images = ["/image/1.jpg", "/image/2.jpg", "/image/3.jpg", "/image/4.jpg"];

// تبدیل اعداد به فارسی
const toPersianDigits = (num) => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num.toString().replace(/\d/g, (d) => persianDigits[parseInt(d)]);
};

export default function WhyTorino() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () =>
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prev = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const getStackedImages = () => [
    ...images.slice(currentIndex),
    ...images.slice(0, currentIndex),
  ];
  const stackedImages = getStackedImages();

  // تنظیم افست افقی بر اساس سایز صفحه
  const horizontalOffset = windowWidth >= 1200 ? 80 : windowWidth >= 768 ? 60 : 30;

  return (
    <section className="w-full flex justify-center mt-10 px-[1rem] md:px-[18px] md:mt-[8rem]">
      <div className="w-full max-w-[327px] sm:max-w-[640px] md:max-w-[1280px] mx-auto">
        {/* عنوان */}
        <div className="flex items-center gap-2 mb-8 max-w-[255px] mx-auto md:max-w-full">
          <img
            src="/image/Group1.svg"
            alt="Group1"
            className="md:hidden w-[34px] h-[38px]"
          />
          <h2 className="md:hidden text-[24px] md:text-2xl font-vazirmatn font-extrabold">
            چرا <span className="text-[#28A745]">تورینو</span>؟
          </h2>
        </div>

        {/* بخش اصلی: کارت‌ها + توضیحات کنار کارت */}
        <div className="relative w-full flex flex-col md:flex-row-reverse items-center md:items-start justify-center md:justify-start gap-6">
          {/* کارت‌ها و پجینیشن */}
          <div className="relative w-full md:w-[60%] flex flex-col justify-center items-center">
            <div className="relative w-full h-[284px] md:h-[380px] xl:h-[479px] flex justify-center items-end">
              <AnimatePresence initial={false}>
                {stackedImages.map((img, i) => {
                  const isTop = i === 0;
                  const offset = i * horizontalOffset;

                  return (
                    <motion.div
                      key={img}
                      layout
                      initial={{ x: 100, opacity: 0 }}
                      animate={{
                        x: -offset,
                        y: i * 10,
                        scale: 1 - i * 0.1,
                        rotate: 0,
                        opacity: 1,
                      }}
                      exit={{ x: -200, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute bottom-0 w-[255px] md:w-[320px] xl:w-[389px] h-[284px] md:h-[380px] xl:h-[479px] rounded-[35px] border border-gray-200 shadow-lg overflow-hidden cursor-pointer"
                      style={{ zIndex: stackedImages.length - i }}
                      onClick={() => {
                        if (isTop) next();
                      }}
                    >
                      <Image
                        src={img}
                        alt={`تورینو ${i + 1}`}
                        fill
                        className="object-cover rounded-[35px]"
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* پجینیشن */}
            <div className="flex justify-center items-center gap-4 mt-4">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  className="w-6 h-6 rotate-180"
                >
                  <path
                    d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z"
                    fill="#10411B"
                  />
                </svg>
              </button>

              <span className="text-[20px] font-vazir-medium">
                <span style={{ color: "#282828" }}>
                  {toPersianDigits(currentIndex + 1)}
                </span>
                <span style={{ color: "rgba(40,40,40,0.7)" }}>
                  /{toPersianDigits(images.length)}
                </span>
              </span>

              <button
                onClick={next}
                disabled={currentIndex === images.length - 1}
                className="disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  className="w-6 h-6 rotate-180"
                >
                  <path
                    d="M566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3C348.8 149.8 348.8 170.1 361.3 182.6L466.7 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L466.7 352L361.3 457.4C348.8 469.9 348.8 490.2 361.3 502.7C373.8 515.2 394.1 515.2 406.6 502.7L566.6 342.7z"
                    fill="#10411B"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* توضیحات کنار کارت‌ها (فقط md و بالاتر) */}
          <div className="hidden md:flex flex-col md:w-[35%] gap-4">
            <div className="flex items-center gap-2">
              <img
                src="/image/whttorino-desktop.svg"
                alt="WhyTorinoSvg"
                className="w-[59px] h-[68px]"
              />
              <h2 className="text-[40px] font-vazirmatn font-extrabold">
                چرا <span className="text-[#28A745]">تورینو</span>؟
              </h2>
            </div>
            <h3 className="font-vazir-medium text-[24px] text-[#282828]">
              تور طبیعت گردی و تاریخی
            </h3>
            <p className="text-[#282828] leading-[2.2] md:leading-[1.8] xl:leading-[2.2] font-iransans text-[20px] md:text-[18px] xl:text-[20px] text-justify">
              اگر دوست داشته باشید که یک جاذبه طبیعی را از نزدیک ببینید و در دل
              طبیعت چادر بزنید یا در یک اقامتگاه بوم گردی اتاق بگیرید، باید تورهای
              طبیعت‌گردی را خریداری کنید. اما اگر بخواهید از جاذبه‌های گردشگری و
              آثار تاریخی یک مقصد خاص بازدید کنید، می‌توانید تورهای فرهنگی و
              تاریخی را انتخاب کنید.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

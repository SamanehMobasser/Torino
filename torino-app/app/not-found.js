
import Image from "next/image";
import Link from "next/link";

export const revalidate = 60; // این باعث میشه صفحه SSG بشه

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row-reverse items-center  gap-4 px-4">
      {/* سمت چپ عکس */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/image/Error%20TV.png" // مسیر عکس دلخواه
          alt="صفحه پیدا نشد"
          width={555}
          height={555}
          className="object-contain"
        />
      </div>

      {/* سمت راست متن و دکمه */}
      <div className="flex-1 flex flex-col items-center text-center space-y-10">
  <h1 className="text-[36px] font-semibold font-yekan-bold text-[#282828]">
    صفحه مورد نظر یافت نشد!
  </h1>

  <Link
    href="/"
    className="flex items-center justify-center bg-[#D8FFE1] text-[#28A745] md:text-[28px] font-yekan-bold font-semibold px-6 py-2 rounded-lg md:w-[361px] md:h-[75px] hover:text-black transition"
  >
    بازگشت به صفحه اصلی
  </Link>
</div>

    </div>
  );
}

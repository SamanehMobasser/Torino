import Image from "next/image";


export const revalidate = 60; 

export default function ServerError() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row-reverse items-center justify-center gap-4 px-4">
      {/* سمت چپ عکس */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/image/Error Lamp Robot.png" 
          alt="خطای سرور"
          width={555}
          height={555}
          className="object-contain"
        />
      </div>

      {/* سمت راست متن + دکمه */}
      <div className="flex-1 flex flex-col items-center text-center font-semibold font-yekan-bold space-y-8">
        <h1 className="text-[36px]  text-[#282828]">
          اتصال با سرور برقرار نیست!
        </h1>
        <p className="text-[24px] text-[#282828]">
          لطفا بعدا دوباره امتحان کنید.
        </p>

      </div>
    </div>
  );
}


"use client";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BookingButton({ tourId }) {
  const { id } = useParams();

  return (
    <Link
      href={`/tours/${tourId}/bookingtour`}
      className="
        w-[154px] h-[42px] flex items-center justify-center
        bg-[#28A745] font-vazir
        text-[#FFFFFF] 
        hover:bg-green-700 
        rounded-[8px]
        transition  
        sm:text-[20px]  
        md:w-[204px] md:h-[56px] 
        md:text-[24px] md:px-6 md:py-2
      "
    >
      رزرو و خرید
    </Link>
  );
}

// "use client";
// import { useRouter } from "next/navigation";

// export default function BookingButton({ tourId }) {
//   const router = useRouter();

//   const handleClick = () => {
//     // مسیر دقیق صفحه رزرو بر اساس ID تور
//     router.push(`/tours/${tourId}/bookingtour`);
//   };

//   return (
//     <button
//       onClick={handleClick}
//       className="
//         w-[154px] h-[42px] flex items-center justify-center
//         bg-[#28A745] font-vazir
//         text-[#FFFFFF] 
//         hover:bg-green-700 
//         rounded-[8px]
//         transition  
//         sm:text-[20px]  
//         md:w-[204px] md:h-[56px] 
//         md:text-[24px] md:px-6 md:py-2
//       "
//     >
//       رزرو و خرید
//     </button>
//   );
// }

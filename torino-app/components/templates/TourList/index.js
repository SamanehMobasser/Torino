"use client";
import TourCard from "./TourCard";
import { useRouter } from "next/navigation";

function TourList({ data }) {
   const router = useRouter();
  return (
    <main className="px-4 md:px-10 mt-10 flex flex-col items-center">
      <div className="w-full max-w-[1280px]">
        {/* تیتر */}
        <h2
          className="block font-yekan-regular text-[20px] text-[#000000] md:text-[32px] mb-6 
               text-center md:text-right max-w-[1280px] w-full"
        >
          همه تورها
        </h2>

        {/* کارت‌ها */}
        <div className="flex flex-wrap gap-10 justify-center md:justify-center lg:justify-start">
          {data.map((tour) => (
            <TourCard
              key={tour.id}
              imageSrc={tour.image}
              location={tour.title || "مبدا نامشخص"}
              description={tour.options}
              price={tour.price}
              onReserve={() => router.push(`/tours/${tour.id}`)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default TourList;

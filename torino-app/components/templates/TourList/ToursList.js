
"use client";
import React from "react";
import TourCard from "./TourCard";
import { useRouter } from "next/navigation";

export default function ToursList({ tours }) {
  const router = useRouter();
  return (
    <section className="max-w-[1280px] mx-auto px-4 mt-8">
      <div className="flex flex-col items-center gap-6 md:grid md:grid-cols-4 md:gap-4">
        {tours?.map((tour) => (
          <TourCard
            key={tour.id}
            imageSrc={tour.image}
            location={tour.origin.title}
            description={tour.options}
            price={tour.price}
            onReserve={() => router.push(`/tours/${tour.id}`)}
          />
        ))}
      </div>
    </section>
  );
}

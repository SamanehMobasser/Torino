"use client";
import Image from "next/image";

export default function HomeBanner() {
  return (
    <div className="w-full relative z-0 aspect-[390/119] md:aspect-[1400/350]">
      <Image
        src="/image/header.png"
        alt="بنر تورینو"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}

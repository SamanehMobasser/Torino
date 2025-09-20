import ModalContainer from "../components/partials/container/ModalContainer";
import MainContent from "@/components/partials/container/MainContent";
import HomeBanner from "@/components/templates/home/HomeBanner";
import HomeIntro from "@/components/templates/home/HomeIntro";
import SearchForm from "@/components/templates/SearchForm";


import Image from "next/image";

import { serverFetch } from "@/core/services/http";
import TourList from "@/components/templates/TourList";
import PhonePurchase from "@/components/templates/home/PhonePurchase";
import WhyTorino from "@/components/templates/home/WhyTorino";

export default async function Home() {
  const data = await serverFetch("tour", null, { cache: "no-store" });

  return (
    <>
      <MainContent>
        <HomeBanner />
        <HomeIntro />
        <SearchForm />
      </MainContent>
      <TourList data={data} /> {/* اول تورها */}
      <PhonePurchase />
      <WhyTorino />
    </>
  );
}

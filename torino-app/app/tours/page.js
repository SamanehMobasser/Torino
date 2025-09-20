
import ToursList from "@/components/templates/TourList/ToursList";

const API_URL = "http://localhost:6500/tour"; // URL API تورها

// این تابع در App Router معادل ISR هست
async function getTours() {
  const res = await fetch(`${API_URL}/index.json`, {
    // revalidate به ثانیه یعنی هر 60 ثانیه دوباره رندر کن
    next: { revalidate: 60 }
  });
  if (!res.ok) {
    throw new Error("خطا در گرفتن تورها");
  }
  const data = await res.json();
  return data;
}

export default async function ToursPage() {
  const tours = await getTours();

  return (
    <main className="px-4 md:px-10 mt-10">
      <ToursList tours={tours} />
    </main>
  );
}

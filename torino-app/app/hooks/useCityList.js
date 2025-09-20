// import { useEffect, useState } from "react";

// export default function useCityList() {
//   const [origins, setOrigins] = useState([]);
//   const [destinations, setDestinations] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:6500/data/Tours/index.json")
//       .then((res) => {
//         if (!res.ok) throw new Error("Network response was not ok");
//         return res.json();
//       })
//       .then((data) => {
//         const uniqueOrigins = [
//           ...new Map(
//             data.map((tour) => [tour.origin.id, tour.origin])
//           ).values(),
//         ];
//         const uniqueDestinations = [
//           ...new Map(
//             data.map((tour) => [tour.destination.id, tour.destination])
//           ).values(),
//         ];

//         setOrigins(uniqueOrigins);
//         setDestinations(uniqueDestinations);
//       })
//       .catch((error) => {
//         console.error("خطا در گرفتن داده‌ها:", error);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   return { origins, destinations, loading };
// }
import { useEffect, useState } from "react";

export default function useCityList() {
  const [origins, setOrigins] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:6500/tour", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // اگر نیاز به توکن احراز هویت دارید:
        // "Authorization": `Bearer ${yourToken}`
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        console.log("داده‌های خام API:", data);
        const uniqueOrigins = [
          ...new Map(
            data.map((tour) => [tour.origin.id, tour.origin])
          ).values(),
        ];
        const uniqueDestinations = [
          ...new Map(
            data.map((tour) => [tour.destination.id, tour.destination])
          ).values(),
        ];
        console.log("Unique Origins:", uniqueOrigins);
        console.log("Unique Destinations:", uniqueDestinations);
        setOrigins(uniqueOrigins);
        setDestinations(uniqueDestinations);
      })
      .catch((error) => {
        console.error("خطا در گرفتن داده‌ها:", error);
        setError(error.message);
      })
      .finally(() => {
        console.log("بارگذاری داده‌ها به پایان رسید");
        setLoading(false);
      });
  }, []);

  return { origins, destinations, loading, error };
}

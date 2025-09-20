// // import { useQuery } from "@tanstack/react-query";
// // import QueryString from "qs";

// // import api from "../config/api";

// // export const useGetUserData = () => {
// //   const queryFn = () => api.get("user/profile");
// //   const queryKey = ["user-data"];

// //   return useQuery({ queryFn, queryKey });
// // };

// // export const useGetTours = (query) => {
// //   const url = "tour?" + QueryString.stringify(query);
// //   console.log(url);

// //   const queryFn = () => api.get(url);
// //   const queryKey = ["tour"];

// //   return useQuery({ queryFn, queryKey, enabled: false });
// // };

// // queries.js
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import QueryString from "qs";
// import api from "../config/api";
// import axios from "axios";
// import { getCookie } from "@/core/utils/cookie";

// // export const useGetUserData = () => {
// //   const queryFn = () => api.get("user/profile");
// //   const queryKey = ["user-data"];

// //   return useQuery({ queryFn, queryKey });
// // };

// export const useGetUserData = () => {
//   const queryFn = () => api.get("user/profile").then((res) => res.data); // فقط data

//   const queryKey = ["user-data"];

//   return useQuery({ queryFn, queryKey });
// };

// export const useGetTours = (query) => {
//   const url = "tour?" + QueryString.stringify(query);
//   const queryFn = () => api.get(url);
//   const queryKey = ["tour"];

//   return useQuery({ queryFn, queryKey, enabled: false });
// };

// // ===== جدید: گرفتن تورهای کاربر =====
// export const useGetUserTours = (enabled = true) => {
//   const queryFn = () => api.get("user/tours");
//   const queryKey = ["user-tours"];

//   return useQuery({ queryFn, queryKey, enabled });
// };

// // export const useGetUserTransactions = () => {
// //   return useQuery({
// //     queryKey: ["user-transactions"],
// //     queryFn: async () => {
// //       // const userCookie = localStorage.getItem("torinoUser");
// //       // const token = JSON.parse(userCookie)?.token;
// //       const res = await api.get("/user/transactions", {
// //         // headers: {
// //         //   Authorization: `Bearer ${token}`,
// //         // },
// //       });
// //       console.log("Transactions from API:", res.data);
// //       return res.data;
// //     },
// //   });
// // };

// export const useGetUserTransactions = () => {
//   return useQuery({
//     queryKey: ["user-transactions"],
//     queryFn: async () => {
//       const token = getCookie("accessToken"); // خواندن توکن از کوکی
//       if (!token) throw new Error("توکن کاربر موجود نیست");

//       const res = await api.get("/user/transactions", {
//         headers: {
//           Authorization: `Bearer ${token}`, // اضافه کردن هدر
//         },
//       });

//       console.log("Transactions from API:", res.data);
//       return res.data;
//     },
//   });
// };



// // export const useGetUserTransactions = () => {
// //   console.log(
// //     "Access Token هنگام اجرای هوک:",
// //     getCookie("accessToken") || "یافت نشد"
// //   );
// //   console.log("Base URL:", process.env.NEXT_PUBLIC_BASE_URL);
// //   return useQuery({
// //     queryKey: ["user-transactions"],
// //     queryFn: async () => {
// //       try {
// //         console.log(
// //           "در حال ارسال درخواست به:",
// //           `${process.env.NEXT_PUBLIC_BASE_URL}user/transactions`
// //         );
// //         const res = await api.get("user/transactions");
// //         if (!res.data) {
// //           throw new Error("داده‌ای از API دریافت نشد.");
// //         }
// //         console.log("Transactions from API:", res.data);
// //         return res.data;
// //       } catch (error) {
// //         console.error("خطا در دریافت تراکنش‌های کاربر:", {
// //           message: error.message,
// //           response: error.response,
// //           status: error.response?.status,
// //           config: error.config,
// //           stack: error.stack,
// //           code: error.code,
// //         });
// //         throw new Error(
// //           error?.response?.data?.message || "خطا در دریافت تراکنش‌های کاربر."
// //         );
// //       }
// //     },
// //     staleTime: 1000 * 60 * 1,
// //     retry: 0,
// //   });
// // };

// export const useUpdateUserProfile = () => {
//   const queryClient = useQueryClient();

//   const mutationFn = async (payload) => {
//     const res = await api.put("user/profile", payload);
//     return res.data; // انتظار می‌رود { message: "..." } باشد
//   };

//   return useMutation({
//     mutationFn,
//     onSuccess: (data) => {
//       queryClient.invalidateQueries(["user-data"]); // بروزرسانی داده کاربر
//       if (data?.message) {
//         console.log("پیام API:", data.message);
//       }
//     },
//     onError: (err) => {
//       console.error("خطا در بروزرسانی پروفایل:", err);
//     },
//   });
// };

// // export const useGetUserTransactions = (enabled = true) => {
// //   const queryFn = async () => {
// //     const userCookie = localStorage.getItem("torinoUser");
// //     if (!userCookie) throw new Error("کاربر وارد نشده");

// //     const token = JSON.parse(userCookie)?.token;
// //     const res = await api.get("user/transactions", {
// //       headers: {
// //         Authorization: `Bearer ${token}`,
// //       },
// //     });

// //     return res.data;
// //   };

// //   const queryKey = ["user-transactions"];

// //   return useQuery({ queryFn, queryKey, enabled });
// // };

// // export const useGetUserTransactions = (enabled = true) => {
// //   const queryFn = async () => {
// //     try {
// //       // بررسی کوکی کاربر
// //       const userCookie = localStorage.getItem("torinoUser");
// //       if (!userCookie) throw new Error("کاربر وارد نشده است.");

// //       const token = JSON.parse(userCookie)?.token;
// //       if (!token) throw new Error("توکن نامعتبر است.");

// //       // درخواست به سرور
// //       const res = await api.get("/user/transactions", {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });

// //       return res.data;
// //     } catch (err) {
// //       // بررسی خطای Axios
// //       if (err.response) {
// //         // خطای سرور با پاسخ مشخص
// //         throw new Error(
// //           err.response.data?.message || "خطای سرور در دریافت تراکنش‌ها."
// //         );
// //       } else if (err.request) {
// //         // درخواست ارسال شد ولی پاسخی نیومد
// //         throw new Error("عدم دریافت پاسخ از سرور. لطفاً اتصال اینترنت را بررسی کنید.");
// //       } else {
// //         // خطاهای دیگر (مثل خطای توکن یا parsing)
// //         throw new Error(err.message || "خطایی رخ داده است.");
// //       }
// //     }
// //   };

// //   return useQuery({
// //     queryKey: ["user-transactions"],
// //     queryFn,
// //     enabled,
// //     retry: false, // می‌تونی true هم بگذاری اگر میخوای اتوماتیک ری‌ترای بشه
// //   });
// // };


// queries.js
import { useQuery,useMutation, useQueryClient } from "@tanstack/react-query";
import QueryString from "qs";
import api from "../config/api";
import axios from "axios";


export const useGetUserData = () => {
  const queryFn = () => api.get("user/profile").then(res => res.data); // فقط data

  const queryKey = ["user-data"];

  return useQuery({ queryFn, queryKey });
};


export const useGetTours = (query) => {
  const url = "tour?" + QueryString.stringify(query);
  const queryFn = () => api.get(url);
  const queryKey = ["tour"];

  return useQuery({ queryFn, queryKey, enabled: false });
};

// ===== جدید: گرفتن تورهای کاربر =====
export const useGetUserTours = (enabled = true) => {
  const queryFn = () => api.get("user/tours");
  const queryKey = ["user-tours"];

  return useQuery({ queryFn, queryKey, enabled });
};

export const useGetUserTransactions = () => {
  return useQuery({
    queryKey: ["user-transactions"],
    queryFn: async () => {
      // const userCookie = localStorage.getItem("torinoUser");
      // const token = JSON.parse(userCookie)?.token;
      const res = await api.get("user/transactions", {
        // headers: {
        //   Authorization: `Bearer ${token}`,
        // },
      });
      console.log("Transactions from API:", res.data);
      return res.data;
    },
  });
};

export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();

  const mutationFn = async (payload) => {
    const res = await api.put("user/profile", payload);
    return res.data; // انتظار می‌رود { message: "..." } باشد
  };

  return useMutation({
    mutationFn,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["user-data"]); // بروزرسانی داده کاربر
      if (data?.message) {
        console.log("پیام API:", data.message);
      }
    },
    onError: (err) => {
      console.error("خطا در بروزرسانی پروفایل:", err);
    },
  });
};




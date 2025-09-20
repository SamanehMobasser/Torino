"use client";
import { createContext, useState, useEffect } from "react";
import { useGetUserData } from "@/core/services/queries";
import { getCookie } from "@/core/utils/cookie";

export const AuthContext = createContext();

export default function AuthProviderContext({ children }) {
  const [user, setUser] = useState(null);
  const { data, isPending } = useGetUserData();

  // بررسی کوکی هنگام لود اولیه
  useEffect(() => {
    const cookieData = getCookie("torinoUser");
    if (cookieData) {
      try {
        const parsed = JSON.parse(cookieData);
        setUser({ mobile: parsed.mobile });
      } catch (e) {
        console.error("Error parsing torinoUser cookie:", e);
      }
    }
  }, []);

  // همگام‌سازی با داده‌های سرور
  useEffect(() => {
    if (data?.data) {
      setUser(data.data);
    }
  }, [data]);

  return (
    <AuthContext.Provider value={{ user, setUser, isPending }}>
      {children}
    </AuthContext.Provider>
  );
}



"use client";

import { createContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation"; // درست است
import { removeCookie } from "@/core/utils/cookie";

import { useGetUserData } from "@/core/services/queries";

export const AuthContext = createContext(); // export

export default function AuthProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data, isLoading, error } = useGetUserData(); // تغییر isPending → isLoading
  const [user, setUser] = useState(null);

  const logout = () => {
    setUser(null);
    removeCookie("accessToken");
    removeCookie("refreshToken");
    removeCookie("torinoUser");
    localStorage.removeItem("torinoUser");
  };

  useEffect(() => {
    if (data?.data) {
      setUser(data.data);
    }
  }, [data]);

  useEffect(() => {
    const publicPaths = ["/", "/tours", "/tours/[id]"];
    const isPublic = publicPaths.some((path) => pathname.startsWith(path));

    if (!isPublic && !isLoading && !data?.data) {
      router.push("/");
    }
  }, [data, isLoading, pathname]);

  // fallback ساده، بدون توقف کامل صفحه
  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

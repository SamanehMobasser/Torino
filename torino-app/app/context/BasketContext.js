"use client";

import { createContext, useState, useContext, useEffect } from "react";

const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);

  // بارگذاری اولیه از localStorage
  useEffect(() => {
    const stored = localStorage.getItem("basket");
    if (stored) setBasket(JSON.parse(stored));
  }, []);

  // ذخیره در localStorage هنگام تغییر
  useEffect(() => {
    localStorage.setItem("basket", JSON.stringify(basket));
  }, [basket]);

  const addToBasket = (tour) => {
    setBasket((prev) => [...prev, tour]);
  };

  return (
    <BasketContext.Provider value={{ basket, addToBasket }}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => useContext(BasketContext);

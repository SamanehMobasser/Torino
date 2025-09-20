"use client";

export function Card({ children, className }) {
  return (
    <div className={`bg-white shadow w-[872px] rounded-xl p-4  ${className || ""}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className }) {
  return (
    <div className={`p-2 ${className || ""}`}>
      {children}
    </div>
  );
}

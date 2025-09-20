"use client";

export function Button({ children, onClick, className, variant = "default", type = "button" }) {
  let baseStyle =
    "px-4 py-2 rounded-xl text-sm font-medium transition focus:outline-none";

  let variants = {
    default: "bg-red-600 text-white hover:bg-green-700",
    ghost: "bg-transparent text-blue-500 hover:bg-blue-100",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant] || variants.default} ${className || ""}`}
    >
      {children}
    </button>
  );
}

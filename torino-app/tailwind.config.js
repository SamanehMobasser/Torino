/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        iransans: ["IRANSans"],
        vazir: ["Vazir-Light"],
        "vazir-bold": ["Vazir-Bold"],
        "vazir-medium": ["Vazir-Medium"],
        vazirmatn: ["Vazirmatn"],
        "yekan-regular": ["YekanBakh-Regular"],
        "yekan-bold": ["YekanBakh-Bold"],
        "yekan-heavy": ["YekanBakh-Heavy"],
      },
      colors: {
        torinoGreen: "#28A745",
      },

      screens: {
        xl2: "1000px", // از 1000px به بالا
        'desk': '958px',
      },
    },
  },
  plugins: [],
};

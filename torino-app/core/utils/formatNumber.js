export const toPersianDigits = (str) => {
  if (!str) return str;
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return str.toString().replace(/\d/g, (digit) => persianDigits[digit]);
};

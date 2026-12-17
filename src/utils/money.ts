import { CURRENCY_SYMBOL } from "../constants/currency";

// Presentation only: -430 becomes "-₹430.00" instead of "₹-430".
export const money = (n: number): string => {
  const sign = n < 0 ? "-" : "";
  return `${sign}${CURRENCY_SYMBOL}${inrFormatter.format(Math.abs(n))}`;
};

export const roundToCents = (n:number):number => Math.round(n*100)/100;

export const parseAmount = (text:string):number | null =>{
  const value = Number(text.trim().replace(",","."));
  return text.trim() === "" || Number.isNaN(value) ? null : value;
}

const inrFormatter =new Intl.NumberFormat("en-IN" ,{
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
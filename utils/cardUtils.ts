import { CardType } from "@/types";

export function detectCardType(cardNumber: string): CardType {
  const cleaned = cardNumber.replace(/\s/g, "");
  if (/^4/.test(cleaned)) return "visa";
  if (/^5[1-5]/.test(cleaned)) return "mastercard";
  if (/^3[47]/.test(cleaned)) return "amex";
  return "unknown";
}

export function formatCardNumber(value: string): string {
  const cleaned = value.replace(/\D/g, "");
  const cardType = detectCardType(cleaned);

  if (cardType === "amex") {
    return cleaned.replace(/(\d{4})(\d{6})(\d{5})/, "$1 $2 $3").trim();
  }

  return cleaned.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function formatExpiry(value: string): string {
  const cleaned = value.replace(/\D/g, "");
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
  }
  return cleaned;
}

export function getLastFour(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s/g, "");
  return cleaned.slice(-4);
}

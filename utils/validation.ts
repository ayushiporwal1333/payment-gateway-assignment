import { CardFormData, FormErrors } from "@/types";
import { detectCardType } from "./cardUtils";

export function validateField(
  name: keyof CardFormData,
  value: string,
  allValues: CardFormData
): string | undefined {
  switch (name) {
    case "cardholderName":
      if (!value.trim()) return "Name is required";
      if (value.trim().length < 2) return "Name must be at least 2 characters";
      return undefined;

    case "cardNumber": {
      const digits = value.replace(/\s/g, "");
      const cardType = detectCardType(digits);
      const expectedLength = cardType === "amex" ? 15 : 16;
      if (!digits) return "Card number is required";
      if (digits.length !== expectedLength)
        return `Must be ${expectedLength} digits`;
      return undefined;
    }

    case "expiry": {
      if (!value) return "Expiry is required";
      const [monthStr, yearStr] = value.split("/");
      const month = parseInt(monthStr, 10);
      const year = parseInt("20" + yearStr, 10);
      if (isNaN(month) || isNaN(year)) return "Invalid date format (MM/YY)";
      if (month < 1 || month > 12) return "Invalid month";
      const now = new Date();
      const expDate = new Date(year, month - 1);
      if (expDate < new Date(now.getFullYear(), now.getMonth()))
        return "Card has expired";
      return undefined;
    }

    case "cvv": {
      const cardType = detectCardType(allValues.cardNumber.replace(/\s/g, ""));
      const expectedLength = cardType === "amex" ? 4 : 3;
      if (!value) return "CVV is required";
      if (!/^\d+$/.test(value)) return "CVV must be digits only";
      if (value.length !== expectedLength)
        return `CVV must be ${expectedLength} digits`;
      return undefined;
    }

    case "amount": {
      if (!value) return "Amount is required";
      const num = parseFloat(value);
      if (isNaN(num) || num <= 0) return "Enter a valid amount";
      if (num > 1000000) return "Amount too large";
      return undefined;
    }

    default:
      return undefined;
  }
}

export function isFormValid(values: CardFormData, errors: FormErrors): boolean {
  const hasErrors = Object.values(errors).some(Boolean);
  const allFilled = Object.entries(values)
    .filter(([key]) => key !== "currency")
    .every(([, val]) => val.trim() !== "");
  return !hasErrors && allFilled;
}

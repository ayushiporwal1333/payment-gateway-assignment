export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export type PaymentStatus =
  | "idle"
  | "processing"
  | "success"
  | "failed"
  | "timeout";

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  amount: number;
  currency: "INR" | "USD";
  attemptNumber: number;
}

export interface Transaction {
  id: string;
  amount: number;
  currency: "INR" | "USD";
  status: "success" | "failed" | "timeout";
  timestamp: string;
  failureReason?: string;
  cardholderName: string;
  lastFourDigits: string;
}

export interface CardFormData {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: "INR" | "USD";
}

export interface FormErrors {
  cardholderName?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
  amount?: string;
}

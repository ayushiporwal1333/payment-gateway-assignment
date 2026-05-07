"use client";
import { useState } from "react";
import { CardFormData, FormErrors } from "@/types";
import { formatCardNumber, formatExpiry } from "@/utils/cardUtils";
import { validateField, isFormValid } from "@/utils/validation";

interface Props {
  onSubmit: (data: CardFormData) => void;
  onChange: (data: CardFormData) => void;
  isProcessing: boolean;
  attemptCount: number;
  maxAttempts: number;
}

const INITIAL_FORM: CardFormData = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

export function CardInput({
  onSubmit,
  onChange,
  isProcessing,
  attemptCount,
  maxAttempts,
}: Props) {
  const [values, setValues] = useState<CardFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof CardFormData, boolean>>
  >({});

  function handleChange(name: keyof CardFormData, raw: string) {
    let value = raw;

    if (name === "cardNumber") value = formatCardNumber(raw);
    if (name === "expiry") value = formatExpiry(raw);
    if (name === "cvv") value = raw.replace(/\D/g, "").slice(0, 4);

    const newValues = { ...values, [name]: value };
    setValues(newValues);
    onChange(newValues);

    if (touched[name]) {
      const error = validateField(name, value, newValues);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  }

  function handleBlur(name: keyof CardFormData) {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, values[name], values);
    setErrors((prev) => ({ ...prev, [name]: error }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(values);
  }

  const formValid = isFormValid(values, errors);
  const submitLabel = isProcessing
    ? `Processing… (Attempt ${attemptCount}/${maxAttempts})`
    : attemptCount > 0
    ? `Retry Payment (${attemptCount}/${maxAttempts})`
    : "Pay Now";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="cardholderName"
          className="block text-sm font-medium mb-1"
        >
          Cardholder Name
        </label>
        <input
          id="cardholderName"
          type="text"
          value={values.cardholderName}
          onChange={(e) => handleChange("cardholderName", e.target.value)}
          onBlur={() => handleBlur("cardholderName")}
          aria-describedby={
            errors.cardholderName ? "cardholderName-error" : undefined
          }
          aria-invalid={!!errors.cardholderName}
          placeholder="John Doe"
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.cardholderName && (
          <p
            id="cardholderName-error"
            role="alert"
            className="text-red-500 text-sm mt-1"
          >
            {errors.cardholderName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="cardNumber" className="block text-sm font-medium mb-1">
          Card Number
        </label>
        <input
          id="cardNumber"
          type="text"
          value={values.cardNumber}
          onChange={(e) => handleChange("cardNumber", e.target.value)}
          onBlur={() => handleBlur("cardNumber")}
          aria-describedby={errors.cardNumber ? "cardNumber-error" : undefined}
          aria-invalid={!!errors.cardNumber}
          placeholder="4242 4242 4242 4242"
          maxLength={19}
          inputMode="numeric"
          className="w-full border rounded-lg px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.cardNumber && (
          <p
            id="cardNumber-error"
            role="alert"
            className="text-red-500 text-sm mt-1"
          >
            {errors.cardNumber}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="expiry" className="block text-sm font-medium mb-1">
            Expiry
          </label>
          <input
            id="expiry"
            type="text"
            value={values.expiry}
            onChange={(e) => handleChange("expiry", e.target.value)}
            onBlur={() => handleBlur("expiry")}
            aria-describedby={errors.expiry ? "expiry-error" : undefined}
            placeholder="MM/YY"
            maxLength={5}
            inputMode="numeric"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.expiry && (
            <p
              id="expiry-error"
              role="alert"
              className="text-red-500 text-sm mt-1"
            >
              {errors.expiry}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cvv" className="block text-sm font-medium mb-1">
            CVV
          </label>
          <input
            id="cvv"
            type="password"
            value={values.cvv}
            onChange={(e) => handleChange("cvv", e.target.value)}
            onBlur={() => handleBlur("cvv")}
            aria-describedby={errors.cvv ? "cvv-error" : undefined}
            placeholder="•••"
            maxLength={4}
            inputMode="numeric"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.cvv && (
            <p
              id="cvv-error"
              role="alert"
              className="text-red-500 text-sm mt-1"
            >
              {errors.cvv}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <select
          value={values.currency}
          onChange={(e) =>
            handleChange("currency", e.target.value as "INR" | "USD")
          }
          className="border rounded-lg px-3 py-2 focus:outline-none"
        >
          <option value="INR">₹ INR</option>
          <option value="USD">$ USD</option>
        </select>
        <div className="flex-1">
          <label htmlFor="amount" className="sr-only">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            value={values.amount}
            onChange={(e) => handleChange("amount", e.target.value)}
            onBlur={() => handleBlur("amount")}
            aria-describedby={errors.amount ? "amount-error" : undefined}
            placeholder="1000"
            min="1"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.amount && (
            <p
              id="amount-error"
              role="alert"
              className="text-red-500 text-sm mt-1"
            >
              {errors.amount}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={!formValid || isProcessing}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
      >
        {submitLabel}
      </button>
    </form>
  );
}

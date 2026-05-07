"use client";
import { CardFormData, CardType } from "@/types";
import { detectCardType } from "@/utils/cardUtils";
import clsx from "clsx";

interface Props {
  formData: CardFormData;
}

function CardTypeBadge({ cardType }: { cardType: CardType }) {
  if (cardType === "unknown") return null;
  const labels = { visa: "VISA", mastercard: "MC", amex: "AMEX" };
  return (
    <span className="text-white font-bold text-lg italic">
      {labels[cardType]}
    </span>
  );
}

export function CardPreview({ formData }: Props) {
  const cardType = detectCardType(formData.cardNumber.replace(/\s/g, ""));

  const displayNumber = formData.cardNumber
    ? formData.cardNumber.padEnd(19, " ").replace(/(\d)(?=.{5,})/g, "•")
    : "•••• •••• •••• ••••";

  const gradients: Record<CardType, string> = {
    visa: "from-blue-600 to-blue-900",
    mastercard: "from-red-500 to-orange-600",
    amex: "from-green-500 to-teal-700",
    unknown: "from-gray-600 to-gray-900",
  };

  return (
    <div
      className={clsx(
        "w-full max-w-sm mx-auto rounded-2xl p-6 bg-linear-to-br shadow-2xl text-white",
        gradients[cardType]
      )}
      aria-label="Card preview"
    >
      <div className="flex justify-between items-start mb-8">
        <div className="w-10 h-8 bg-yellow-300 rounded-md opacity-80" />
        <CardTypeBadge cardType={cardType} />
      </div>

      <p className="text-xl tracking-widest font-mono mb-6">{displayNumber}</p>

      <div className="flex justify-between text-sm">
        <div>
          <p className="text-white/60 text-xs uppercase">Card Holder</p>
          <p className="font-semibold uppercase tracking-wide">
            {formData.cardholderName || "YOUR NAME"}
          </p>
        </div>
        <div>
          <p className="text-white/60 text-xs uppercase">Expires</p>
          <p className="font-semibold">{formData.expiry || "MM/YY"}</p>
        </div>
      </div>
    </div>
  );
}

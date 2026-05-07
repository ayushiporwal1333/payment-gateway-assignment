"use client";
import { useState } from "react";
import { Transaction } from "@/types";
import { CheckCircle, XCircle, Clock } from "lucide-react";

interface Props {
  transactions: Transaction[];
}

const statusIcon = {
  success: <CheckCircle className="w-4 h-4 text-green-500" />,
  failed: <XCircle className="w-4 h-4 text-red-500" />,
  timeout: <Clock className="w-4 h-4 text-orange-500" />,
};

export function TransactionHistory({ transactions }: Props) {
  const [selected, setSelected] = useState<Transaction | null>(null);

  if (transactions.length === 0) {
    return (
      <p className="text-gray-400 text-sm text-center py-4">
        No transactions yet
      </p>
    );
  }

  return (
    <div>
      <h2 className="font-semibold text-lg mb-3">Transaction History</h2>
      <ul className="space-y-2">
        {transactions.map((tx) => (
          <li key={tx.id}>
            <button
              onClick={() => setSelected(selected?.id === tx.id ? null : tx)}
              className="w-full text-left border rounded-lg p-3 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {statusIcon[tx.status]}
                  <span className="font-mono text-xs text-gray-400">
                    {tx.id.slice(0, 8)}…
                  </span>
                </div>
                <span className="font-semibold">
                  {tx.currency === "INR" ? "₹" : "$"}
                  {tx.amount}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(tx.timestamp).toLocaleString()}
              </p>

              {selected?.id === tx.id && (
                <div className="mt-3 pt-3 border-t text-sm space-y-1">
                  <p>
                    <span className="text-gray-500">Name:</span>{" "}
                    {tx.cardholderName}
                  </p>
                  <p>
                    <span className="text-gray-500">Card:</span> ••••{" "}
                    {tx.lastFourDigits}
                  </p>
                  <p>
                    <span className="text-gray-500">Status:</span> {tx.status}
                  </p>
                  {tx.failureReason && (
                    <p>
                      <span className="text-gray-500">Reason:</span>{" "}
                      {tx.failureReason}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 font-mono">ID: {tx.id}</p>
                </div>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

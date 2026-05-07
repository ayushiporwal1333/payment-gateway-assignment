import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { transactionId } = body;

  if (!transactionId) {
    return NextResponse.json(
      { success: false, error: "Missing transaction ID" },
      { status: 400 }
    );
  }

  const roll = Math.random();

  if (roll < 0.6) {
    return NextResponse.json({
      success: true,
      transactionId,
      message: "Payment processed successfully",
    });
  } else if (roll < 0.85) {
    const reasons = [
      "Insufficient funds",
      "Card declined by bank",
      "Invalid card details",
      "Transaction limit exceeded",
    ];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    return NextResponse.json({
      success: false,
      transactionId,
      error: reason,
    });
  } else {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    return NextResponse.json({
      success: false,
      transactionId,
      error: "Gateway timeout",
    });
  }
}

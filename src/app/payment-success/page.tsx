"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";

function PaymentResult() {
  const router = useRouter();
  const params = useSearchParams();
  const { clearCart } = useCart();
  const handled = useRef(false);
  const [status, setStatus] = useState<"checking" | "paid" | "failed">("checking");

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    const sessionId = params.get("session_id");
    const verify = async () => {
      try {
        if (!sessionId) throw new Error("no session");
        const res = await fetch(`/api/verify-payment?session_id=${encodeURIComponent(sessionId)}`);
        const data = await res.json();
        if (!data.paid) throw new Error("not paid");
        clearCart(); // payment confirmed: empty the cart
        setStatus("paid");
        setTimeout(() => router.push("/"), 3000);
      } catch {
        setStatus("failed");
      }
    };
    verify();
  }, [params, clearCart, router]);

  if (status === "checking") {
    return <div className="text-center mt-10 text-gray-700">Confirming your payment...</div>;
  }
  if (status === "failed") {
    return (
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold text-red-600">We could not confirm your payment</h1>
        <p className="text-gray-700 mt-4">Your cart was not changed. Please go back to your cart and try again.</p>
      </div>
    );
  }
  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-green-600">Payment Successful 🎉</h1>
      <p className="text-gray-700 mt-4">Your cart has been cleared. Redirecting to home page...</p>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={null}>
      <PaymentResult />
    </Suspense>
  );
}

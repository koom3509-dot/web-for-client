import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/order-confirmation";

export const metadata: Metadata = { title: "Order confirmed" };

export default function OrderConfirmationPage() {
  return <OrderConfirmation />;
}

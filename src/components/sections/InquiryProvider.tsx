"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { emptyExtras, type Choice, type Extras, type Prices } from "@/lib/offers";

interface InquiryState {
  prices: Prices;
  choice: Choice;
  select: (plan: Choice) => void;
  extras: Extras;
  toggle: (item: keyof Extras) => void;
  clear: () => void;
}

const Inquiry = createContext<InquiryState | null>(null);

export function InquiryProvider({ children, prices }: { children: ReactNode; prices: Prices }) {
  const [choice, select] = useState<Choice>("");
  const [extras, setExtras] = useState(emptyExtras);
  function toggle(item: keyof Extras) {
    setExtras(prev => ({ ...prev, [item]: !prev[item] }));
  }
  function clear() {
    select("");
    setExtras(emptyExtras);
  }
  return <Inquiry.Provider value={{ prices, choice, select, extras, toggle, clear }}>
    {children}
  </Inquiry.Provider>;
}

export function useInquiry() {
  const state = useContext(Inquiry);
  if (!state) throw new Error("Missing InquiryProvider");
  return state;
}

"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { emptyExtras, type Choice, type Extras, type Prices } from "@/lib/offers";
import type { Subject } from "@/lib/studio";

interface InquiryState {
  prices: Prices;
  choice: Choice;
  select: (plan: Choice) => void;
  extras: Extras;
  toggle: (item: keyof Extras) => void;
  topic: Subject;
  chooseTopic: (subject: Subject) => void;
  replace: (plan: Choice, extras: Extras) => void;
  clear: () => void;
}

const Inquiry = createContext<InquiryState | null>(null);

export function InquiryProvider({ children, prices }: { children: ReactNode; prices: Prices }) {
  const [choice, setChoice] = useState<Choice>("");
  const [extras, setExtras] = useState(emptyExtras);
  const [topic, setTopic] = useState<Subject>("open");
  function toggle(item: keyof Extras) {
    setExtras(prev => ({ ...prev, [item]: !prev[item] }));
    if (item === "chatbot" && topic === "bot" && extras.chatbot) setTopic(choice ? "web" : extras.care ? "care" : "open");
    if (item === "care" && topic === "care" && extras.care) setTopic(choice ? "web" : extras.chatbot ? "bot" : "open");
  }
  function select(plan: Choice) {
    setChoice(plan);
    if (topic === "software" || topic === "automation") return;
    if (plan) setTopic("web");
    else if (topic === "web") setTopic(extras.chatbot ? "bot" : extras.care ? "care" : "open");
  }
  function chooseTopic(subject: Subject) {
    setTopic(subject);
    if (subject === "bot") setExtras(prev => ({ ...prev, chatbot:true }));
  }
  function replace(plan: Choice, next: Extras) {
    setChoice(plan);
    setExtras(next);
    setTopic(plan ? "web" : next.chatbot ? "bot" : next.care ? "care" : "open");
  }
  return <Inquiry.Provider value={{ prices, choice, select, extras, toggle, topic, chooseTopic, replace, clear: () => replace("", emptyExtras) }}>
    {children}
  </Inquiry.Provider>;
}

export function useInquiry() {
  const state = useContext(Inquiry);
  if (!state) throw new Error("Missing InquiryProvider");
  return state;
}

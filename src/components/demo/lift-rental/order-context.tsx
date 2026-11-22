"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/** Selected platform height in metres, "unsure", or nothing yet. */
export type Choice = number | "unsure" | null;

type OrderState = {
  choice: Choice;
  setChoice: (choice: Choice) => void;
  /** Pre-select a platform from elsewhere on the page and ask the form to take focus. */
  pick: (choice: Choice) => void;
  /** Increments on every `pick`, so the form knows when to move focus. */
  pickTick: number;
};

const OrderContext = createContext<OrderState | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice>(null);
  const [pickTick, setPickTick] = useState(0);

  const pick = useCallback((next: Choice) => {
    setChoice(next);
    setPickTick((t) => t + 1);
  }, []);

  const value = useMemo(() => ({ choice, setChoice, pick, pickTick }), [choice, pick, pickTick]);
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}

/** Link to the order form that pre-selects a platform height. */
export function OrderLink({
  height,
  className,
  ariaLabel,
  children,
}: {
  height: number;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const { pick } = useOrder();
  return (
    <a href="#order" aria-label={ariaLabel} className={className} onClick={() => pick(height)}>
      {children}
    </a>
  );
}

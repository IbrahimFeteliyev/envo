"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import type { DemoProps } from "../types";
import type { Copy } from "./content";
import type { CourseId, ProgramId } from "./data";

export type ModalState =
  | { type: "course"; id: CourseId }
  | { type: "level" }
  | { type: "abroad" }
  | { type: "speaking" }
  | { type: "signup" }
  | { type: "info"; kind: "privacy" | "terms" };

type DemoContextValue = {
  copy: Copy;
  labels: DemoProps["labels"];
  requestHref: string;
  modal: ModalState | null;
  open: (modal: ModalState) => void;
  close: () => void;
  /** Program selected in the sign-up form (shared by the section form and the dialog form). */
  program: ProgramId | "";
  setProgram: (program: ProgramId | "") => void;
  /** Pre-selects a program and switches the dialog to the sign-up form. */
  choose: (program: ProgramId) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used inside <DemoProvider>");
  return value;
}

export function DemoProvider({
  copy,
  labels,
  requestHref,
  children,
}: {
  copy: Copy;
  labels: DemoProps["labels"];
  requestHref: string;
  children: ReactNode;
}) {
  const [modal, setModal] = useState<ModalState | null>(null);
  const [program, setProgram] = useState<ProgramId | "">("");

  const open = useCallback((next: ModalState) => setModal(next), []);
  const close = useCallback(() => setModal(null), []);
  const choose = useCallback((next: ProgramId) => {
    setProgram(next);
    setModal({ type: "signup" });
  }, []);

  const value = useMemo(
    () => ({ copy, labels, requestHref, modal, open, close, program, setProgram, choose }),
    [copy, labels, requestHref, modal, open, close, program, choose],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

/** A button that opens one of the demo dialogs. Usable from server components. */
export function OpenModalButton({
  modal,
  children,
  ...rest
}: { modal: ModalState; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type">) {
  const { open } = useDemo();
  return (
    <button type="button" onClick={() => open(modal)} {...rest}>
      {children}
    </button>
  );
}

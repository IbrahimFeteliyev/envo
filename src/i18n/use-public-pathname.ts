"use client";

import { usePathname } from "next/navigation";
import { toPublicPath } from "./routing";

/** `usePathname()` that returns the same public URL on the server and the client. */
export function usePublicPathname() {
  return toPublicPath(usePathname());
}

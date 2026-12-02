"use client";

import { useEffect, useRef } from "react";
import { subscribe, type FrameCb } from "@/lib/frame";

export function useFrame(cb: FrameCb) {
  const ref = useRef(cb);
  useEffect(() => {
    ref.current = cb;
  });
  useEffect(() => subscribe((t, m) => ref.current(t, m)), []);
}

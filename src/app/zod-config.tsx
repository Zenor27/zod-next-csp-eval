"use client";

import { PropsWithChildren, useEffect } from "react";
import z from "zod";

export const ZodConfig = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    z.config({ jitless: true });
  }, []);
  return children;
};

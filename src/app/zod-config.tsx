"use client";

import { PropsWithChildren } from "react";
import z from "zod";

z.config({ jitless: true });

export const ZodConfig = ({ children }: PropsWithChildren) => {
  return children;
};

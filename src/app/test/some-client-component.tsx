"use client";

import { z } from "zod";

const SCHEMA = z.object({
  foo: z.number(),
});

export const SomeClientComponent = () => {
  const parsed = SCHEMA.safeParse({ foo: 42 });
  return <div>{parsed.data?.foo}</div>;
};

export default SomeClientComponent;

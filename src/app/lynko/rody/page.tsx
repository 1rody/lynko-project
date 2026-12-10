import type { Metadata } from "next";
import { LynkoView } from "@/src/components/lynko/Model";
import { defaultLynko } from "@/src/data/defaultLynko";
import rody from "@/src/data/rody.json";
import type { Lynko } from "@/src/types/lynko";

// my own lynko, self hosted: export it on the editor (Export JSON) and replace src/data/rody.json
const lynko = { ...defaultLynko, ...rody, style: { ...defaultLynko.style, ...rody.style } } as Lynko;

export const metadata: Metadata = {
  title: `${lynko.username} | Lynko`,
  description: lynko.description,
};

export default function Rody() {
  return <LynkoView lynko={lynko} />;
}

import Background from "@/src/components/layout/Background";
import Model from "@/src/components/lynko/Model";
import { LynkoProvider } from "@/src/context/LynkoContext";

export default function Lynko() {
  return (
    <LynkoProvider>
      <Background/>
      <Model/>
    </LynkoProvider>
  );
}

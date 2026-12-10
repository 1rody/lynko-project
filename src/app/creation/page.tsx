import SideBar from "@/src/components/layout/SideBar";
import Model from "@/src/components/lynko/Model";
import { LynkoProvider } from "@/src/context/LynkoContext";

export default function Creation() {
  return (
    <LynkoProvider>
      <SideBar/>
      <main className="h-screen w-full items-center justify-center">
        <Model editor/>
      </main>
    </LynkoProvider>
  );
}

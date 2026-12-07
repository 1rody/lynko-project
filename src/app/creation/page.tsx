



import Navigation from "@/src/components/layout/SideBar";
import Model from "@/src/components/lynko/Model";

export default function Home() {
  return (
    <>
    <Navigation/>
    <main className="h-screen w-full items-center justify-center">
        <Model/>
    </main>
    </>
  );
}

// import SideBar from "@/src/components/layout/SideBar";
// import Model from "@/src/components/lynko/Model";
// import { LynkoProvider } from "@/src/context/LynkoContext";
//
// export default function Creation() {
//   return (
//     <LynkoProvider>
//       <SideBar/>
//       <main className="h-screen w-full items-center justify-center">
//         <Model/>
//       </main>
//     </LynkoProvider>
//   );
// }

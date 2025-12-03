// import Logo from "../../../../public/logo.png";
import type { Metadata } from "next";
// import Image from "next/image";

export const metadata: Metadata = {
  title: "Sign-in",
  description:"Admin dashboard for managing Meistergen Technologies",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-center mt-10 p-10 sm:mb-12 mb-0">
      <div className="sm:shadow-2xl sm:p-20 rounded-xl border-0 sm:border border-transparent dark:border-border shadow-none w-full sm:w-auto">
        <div className="relative flex items-center justify-center mb-10">
          
        </div>
        {children}
      </div>
    </div>
  );
}

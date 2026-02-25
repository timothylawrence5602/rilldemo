"use client";

import { usePathname } from "next/navigation";
import RillForm from "@/app/components/RillForm";

export default function CatchAllBuilderPage() {
  const pathname = usePathname();

  // Show the Rill form for the root path
  if (pathname === "/") {
    return <RillForm />;
  }

  // For other paths, you can add other components or pages here
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-2xl font-light text-gray-900">Page not found</h1>
        <p className="text-gray-500 mt-2">The page you're looking for doesn't exist.</p>
      </div>
    </div>
  );
}

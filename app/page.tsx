"use client";

import { useState } from "react";
import { SelectedPage } from "@/utils/types";
import Benefits from "@/components/benefits/Benefits";

export default function HomePage() {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <Benefits setSelectedPage={setSelectedPage} />
    </main>
  );
}

"use client";

import { useState, useCallback } from "react";
import Preloader from "@/components/ui/Preloader"; // same folder

export default function RootProviders({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);

  const handleComplete = useCallback(() => {
    setDone(true);
    document.body.classList.add("preloader-done");
  }, []);

  return (
    <>
      {!done && <Preloader onComplete={handleComplete} duration={1800} />}
      <div className={`page-content-wrap ${done ? "is-visible" : ""}`}>
        {children}
      </div>
    </>
  );
}
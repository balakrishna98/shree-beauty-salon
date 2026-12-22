"use client";

import { useEffect } from "react";
import { Printer } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PrintButton() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      const timeout = window.setTimeout(() => window.print(), 600);
      return () => window.clearTimeout(timeout);
    }
  }, []);

  return (
    <Button variant="primary" onClick={() => window.print()}>
      <Printer aria-hidden="true" size={17} />
      Print / Save as PDF
    </Button>
  );
}

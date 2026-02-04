"use client";

import * as React from "react";
import { useLanguage } from "@/contexts/language-context";
import { Globe } from "lucide-react";
import { Button } from "./button";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage(language === "en" ? "hi" : "en")}
        className="gap-2"
      >
        <Globe className="w-4 h-4" />
        <span className="font-medium">{language === "en" ? "हिंदी" : "English"}</span>
      </Button>
    </div>
  );
}

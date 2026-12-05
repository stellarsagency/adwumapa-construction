"use client";

import * as React from "react";
import { QuoteForm } from "@/components/quote-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type QuoteContextValue = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const QuoteContext = React.createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const value = React.useMemo(
    () => ({
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [isOpen]
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request a free quote</DialogTitle>
            <DialogDescription>
              Tell us about your project. Our team responds within one business
              day.
            </DialogDescription>
          </DialogHeader>
          <QuoteForm />
        </DialogContent>
      </Dialog>
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = React.useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used inside QuoteProvider");
  }
  return ctx;
}

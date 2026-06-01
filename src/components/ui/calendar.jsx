"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

function toInputValue(date) {
  if (!date) {
    return "";
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Calendar({ className, selected, onSelect, ...props }) {
  return (
    <div className={cn("p-3", className)}>
      <input
        type="date"
        className={cn(
          "w-full rounded-md border border-border bg-background px-3 py-2 text-sm",
          "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
        value={toInputValue(selected)}
        onChange={(event) => {
          const value = event.target.value;
          if (!value) {
            onSelect?.(undefined);
            return;
          }

          onSelect?.(new Date(`${value}T00:00:00`));
        }}
        {...props}
      />
    </div>
  );
}

export { Calendar };

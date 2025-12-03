"use client";

import { Form } from "@ui/components/ui/form";
import { cn } from "@ui/lib/utils";
import type { ServerActionResponse } from "@utils/types";
import type React from "react";
import { createContext, useCallback, useContext } from "react";
import type { UseFormReturn } from "react-hook-form";

interface DataFormContextType {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  form: any;
  state: ServerActionResponse;
}

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
const DataFormContext = createContext<any | undefined>(undefined);

interface DataFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  form: any;
  state: ServerActionResponse;
}

function DataForm({ form, state, children, action, className, ...props }: DataFormProps) {
  const customAction = useCallback(
    (form: UseFormReturn, formData: FormData) => {
      if (!action || typeof action === "string") return;
      const values = form.getValues();
      for (const key of Object.keys(values)) {
        if (!formData.has(key)) {
          const value = values[key];
          if (typeof value === "string") {
            formData.append(key, value);
          } else if (typeof value === "number") {
            formData.append(key, value.toString());
          } else if (value instanceof Date) {
            formData.append(key, value.toISOString());
          } else if (Array.isArray(value) || typeof value === "object") {
            formData.append(key, JSON.stringify(value));
          } else if (typeof value === "boolean") {
            formData.append(key, value ? "true" : "false");
          }
        }
      }
      action(formData);
    },
    [action],
  );
  return (
    <Form {...form}>
      <form action={(data) => customAction(form, data)} className={cn("grid gap-4", className)} {...props}>
        <DataFormContext.Provider
          value={{
            form,
            state,
          }}
        >
          {children}
        </DataFormContext.Provider>
      </form>
    </Form>
  );
}

function useDataForm() {
  const context = useContext(DataFormContext);
  if (!context) {
    throw new Error("useDataForm must be used within a DataForm");
  }
  return context as DataFormContextType;
}

export { DataForm, useDataForm };

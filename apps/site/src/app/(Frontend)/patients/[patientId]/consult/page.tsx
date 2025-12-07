"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ConsultationPage from "./components/Consultation";

export default function Page() {
  const queryClient = new QueryClient();
  return (
    <div>
     <QueryClientProvider client={queryClient}>
      <ConsultationPage />
    </QueryClientProvider>
    </div>
  );
}
"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@ui/lib/utils";
import { Button } from "@ui/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ui/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@ui/components/ui/popover";
import { useQuery } from "@tanstack/react-query";
import { searchMedicines } from "@/app/(Frontend)/dashboard/lib/action"; // Import your API helper
import { useDebounce} from "@ui/hooks/use-debounce" ; // You need a debounce hook

interface MedicineSearchProps {
  value: string;
  onSelect: (medicine: any) => void; // Passing full medicine object back
}

export function MedicineSearch({ value, onSelect }: MedicineSearchProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const debouncedQuery = useDebounce(query, 300); // Wait 300ms before API call

  const { data: medicines, isLoading } = useQuery({
    queryKey: ["medicines", debouncedQuery],
    queryFn: () => searchMedicines(debouncedQuery),
    enabled: debouncedQuery.length >= 3, // Only search if 3+ chars
  });

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-9 border-none shadow-none bg-transparent font-medium text-left px-3 hover:bg-muted/50"
        >
          {value || "Search medicine..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0" align="start">
        <Command shouldFilter={false}> {/* Important: We filter on server, not client */}
          <CommandInput 
            placeholder="Type medicine (e.g. Dolo)..." 
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            {isLoading && (
               <div className="py-6 text-center text-sm text-muted-foreground flex justify-center gap-2">
                 <Loader2 className="h-4 w-4 animate-spin" /> Searching...
               </div>
            )}
            {!isLoading && medicines?.length === 0 && (
              <CommandEmpty>No medicine found.</CommandEmpty>
            )}
            
            {medicines?.map((med: any) => (
              <CommandItem
                key={med.id}
                value={med.label} // This is what triggers onSelect
                onSelect={() => {
                  onSelect(med); // Send the whole object to parent
                  setOpen(false);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    value === med.label ? "opacity-100" : "opacity-0"
                  )}
                />
                <div className="flex flex-col">
                   <span>{med.label}</span>
                   <span className="text-xs text-muted-foreground">{med.type} • {med.dosage}</span>
                </div>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, QrCode, Smartphone, Loader2, User, Phone } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/components/ui/tabs";
import { Input } from "@ui/components/ui/input";
import { Button } from "@ui/components/ui/button";
import { Card } from "@ui/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@ui/components/ui/toggle-group";
import { Label } from "@ui/components/ui/label";
import { searchPatients } from "./lib/action"; // Ensure this path matches your file structure

// --- Define the Search Modes ---
type SearchMode = 'id' | 'phone_name';

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("manual");
  const [searchMode, setSearchMode] = useState<SearchMode>('id');

  // Input States
  const [idQuery, setIdQuery] = useState("");
  const [phoneQuery, setPhoneQuery] = useState("");
  const [nameQuery, setNameQuery] = useState("");

  // Search Logic States
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false); // To show "No result" only after searching

  const handleSearch = async () => {
    setIsLoading(true);
    setHasSearched(true); // Mark that a search was attempted
    setSearchResults([]); // Clear previous results

    try {
      let response;

      if (searchMode === 'id' && idQuery) {
        response = await searchPatients({ id: idQuery });
      } else if (searchMode === 'phone_name' && (phoneQuery || nameQuery)) {
        response = await searchPatients({ phone: phoneQuery, name: nameQuery });
      }

      // Check if response has data.patient array
      if (response && response.data && Array.isArray(response.data.patient)) {
        setSearchResults(response.data.patient);
      }
    } catch (error) {
      console.error("Search failed:", error);
      // Optional: Add toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPatient = (id: string) => {
    router.push(`/patients/${id}/consult`);
  };

  // UI Helpers
  const hasResults = searchResults.length > 0;
  const showEmptyState = !isLoading && hasSearched && !hasResults;
  
  // Validation to disable button if inputs are empty
  const isButtonDisabled = searchMode === 'id' ? !idQuery : (!phoneQuery && !nameQuery);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8">
      
      {/* --- Hero Section --- */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-primary tracking-tight">
          Good Morning, Dr. Sharma.
        </h1>
        <p className="text-muted-foreground text-lg">
          Ready to consult? Identify your patient to begin.
        </p>
      </div>

      {/* --- Smart Search Card --- */}
      <Card className="w-full max-w-2xl p-6 shadow-lg border-border/50 bg-white/80 backdrop-blur">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="manual" className="gap-2">
              <Smartphone className="h-4 w-4" /> Manual Search
            </TabsTrigger>
            <TabsTrigger value="qr" className="gap-2">
              <QrCode className="h-4 w-4" /> Scan QR
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Manual Input (with Toggle) */}
          <TabsContent value="manual" className="space-y-4">
            
            {/* Search Mode Toggle */}
            <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium text-muted-foreground">Search Type</Label>
                <ToggleGroup 
                    type="single" 
                    value={searchMode} 
                    onValueChange={(value: SearchMode) => {
                        if (value) {
                            setSearchMode(value);
                            setHasSearched(false); // Reset search state on switch
                            setSearchResults([]);
                        }
                    }}
                    className="justify-start"
                >
                    <ToggleGroupItem 
                        value="id" 
                        aria-label="Toggle ID Search" 
                        className="h-10 px-4 text-sm gap-2"
                    >
                        <Search className="h-4 w-4" /> Patient ID
                    </ToggleGroupItem>
                    <ToggleGroupItem 
                        value="phone_name" 
                        aria-label="Toggle Name/Phone Search"
                        className="h-10 px-4 text-sm gap-2"
                    >
                        <Phone className="h-4 w-4" /> Name / Phone
                    </ToggleGroupItem>
                </ToggleGroup>
            </div>

            {/* Input & Button Area */}
            <div className="flex gap-2 items-start">
                
                {searchMode === 'id' ? (
                    // Mode 1: Search by ID (Single Input)
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                        <Input 
                            placeholder="Enter Patient ID (e.g., 10042)" 
                            className="pl-10 h-12 text-lg bg-white"
                            value={idQuery}
                            onChange={(e) => setIdQuery(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        />
                    </div>
                ) : (
                    // Mode 2: Search by Phone and Name (Two Inputs)
                    <>
                        <div className="relative flex-1">
                            <Phone className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                            <Input 
                                placeholder="Phone Number" 
                                className="pl-10 h-12 bg-white"
                                value={phoneQuery}
                                onChange={(e) => setPhoneQuery(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            />
                        </div>
                        <div className="relative flex-1">
                            <User className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                            <Input 
                                placeholder="Name (Optional)" 
                                className="pl-10 h-12 bg-white"
                                value={nameQuery}
                                onChange={(e) => setNameQuery(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            />
                        </div>
                    </>
                )}
                
                <Button 
                    size="lg" 
                    className="h-12 px-8" 
                    onClick={handleSearch} 
                    disabled={isLoading || isButtonDisabled}
                >
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Search"}
                </Button>
            </div>
          </TabsContent>

          {/* Tab 2: QR Scanner Placeholder */}
          <TabsContent value="qr">
            <div className="h-64 bg-muted/50 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-border">
              <QrCode className="h-12 w-12 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Camera permission required</p>
              <Button variant="outline" className="mt-4">Activate Camera</Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* --- Results Dropdown (The Patient Picker) --- */}
        {hasResults && (
          <div className="mt-6 animate-in fade-in slide-in-from-top-2">
            <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
              Search Results ({searchResults.length} found)
            </div>
            <div className="space-y-2">
              {searchResults.map((p: any) => (
                <div
                  key={p.id}
                  onClick={() => handleSelectPatient(p.id)}
                  className="flex items-center justify-between p-4 rounded-lg border border-border bg-white hover:border-primary/50 hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold">
                      {p.fullName?.[0] || 'P'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary">
                        {p.fullName || 'Unknown Patient'}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {p.gender}, {p.age} years • {p.phone}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground">
                    ID: {p.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {showEmptyState && (
          <div className="mt-6 p-4 text-center text-muted-foreground bg-muted/30 rounded-lg">
            No patient found matching the search criteria. 
            <span className="text-primary cursor-pointer hover:underline ml-1">
                Register New?
            </span>
          </div>
        )}
        
      </Card>
    </div>
  );
}
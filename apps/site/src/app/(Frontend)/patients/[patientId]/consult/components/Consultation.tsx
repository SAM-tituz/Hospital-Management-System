"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { set, z } from "zod";
import {
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  Loader2,
  CalendarIcon,
} from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { toast } from "sonner";

// UI Components
import { Button } from "@ui/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@ui/components/ui/card";
import { Input } from "@ui/components/ui/input";
import { Textarea } from "@ui/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@ui/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/components/ui/select";

// Actions
import {
  searchPatients,
  createVisit,
} from "@/app/(Frontend)/dashboard/lib/action";
import { PrintablePrescription } from "@ui/components/print/prescription-template";
import { MedicineSearch } from "./SearchMedicine";
import { useQuery } from "@tanstack/react-query";
import { DatePicker } from "./DatePicker";

// --- 1. Zod Validation Schema ---
const consultationSchema = z.object({
  vitals: z.object({
    bp: z.string().min(1, "BP is required"),
    weight: z.string().min(1, "Weight is required"),
    heartRate: z.string().nonempty("Heart Rate is required"),
  }),
  diagnosis: z.string().min(3, "Diagnosis is required"),
  observations: z.string().optional(),
  followUpDate: z.string().optional(),
  medicines: z
    .array(
      z.object({
        type: z.enum(["Tab", "Cap", "Syp", "Inj", "Oint"]),
        name: z.string().min(2, "Medicine name required"),
        dosage: z.string().min(1, "Dosage required"),
        frequency: z.string(),
        timing: z.enum([
          "After Food",
          "Before Food",
          "Empty Stomach",
          "Bedtime",
        ]),
        duration: z.string().min(1, "Duration required"),
        quantity: z.string().optional(),
      })
    )
    .min(1, "At least one medicine is required"),
});

type ConsultationFormValues = z.infer<typeof consultationSchema>;

export default function ConsultationPage() {
  const { patientId } = useParams(); // Get ID from URL
  console.log("Current Params:", { patientId });
  const router = useRouter();
  const printRef = useRef(null);

  // --- State for Data & Loading ---
  const [isSaving, setIsSaving] = useState(false);

  // --- 2. Fetch Patient Data (Replaces useQuery) ---
  // useEffect(() => {
  //   // If no ID exists, stop loading immediately
  //   if (!patientId) {
  //     console.error("No patientId found in URL parameters.");
  //     setIsLoading(false);
  //     return;
  //   }

  //   const fetchPatientData = async () => {
  //     try {
  //       console.log("Fetching data for ID:", patientId); // DEBUG LOG

  //       // Pass the ID as a string
  //       const res = await searchPatients({ id: String(patientId) });

  //       console.log("API Response:", res); // DEBUG LOG

  //       if (res?.data?.patient) {
  //         // Handle array vs object response
  //         const found = Array.isArray(res.data.patient)
  //           ? res.data.patient[0]
  //           : res.data.patient;
  //         setPatient(found);
  //       } else {
  //         console.warn("Patient data not found in response");
  //       }
  //     } catch (error) {
  //       console.error("Error fetching patient:", error);
  //       toast.error("Could not load patient details");
  //     } finally {
  //       // This ensures the spinner ALWAYS goes away
  //       setIsLoading(false);
  //     }
  //   };

  //   fetchPatientData();
  // }, [patientId]);

  const {
    data: patientData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["patient", patientId],
    queryFn: async () => {
      if (!patientId) return null;
      const response = await searchPatients({ id: String(patientId) });
      return response;
    },
    enabled: !!patientId,
  });
  const patient =
    patientData?.data?.patient?.[0] || patientData?.data?.patient || null;

  // --- 3. Form Setup ---
  const form = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      vitals: { bp: "", weight: "", heartRate: "" },
      diagnosis: "",
      observations: "",
      medicines: [
        {
          type: "Tab",
          name: "",
          dosage: "",
          frequency: "1-0-1",
          timing: "After Food",
          duration: "3 Days",
          quantity: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "medicines",
  });

  // --- 4. Print Handler ---
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Rx-${patient?.fullName || "Patient"}`,
  });

  // --- 5. Submit Handler (Replaces useMutation) ---
  const onSubmit = async (data: ConsultationFormValues) => {
    console.log("🟢 Submit Triggered", data);
    setIsSaving(true);
    try {
      // API Call
      const result = await createVisit({
        patientId: patientId, // Ensure patientId is passed
        ...data,
      });

      // Check result (Assuming your handleResponse throws if not ok, but checks anyway)
      if (result) {
        toast.success("Visit Saved", {
          description: "Prescription record created successfully.",
        });

        // Trigger Print
        handlePrint();

        // Optional: Reset form or redirect
        // form.reset();
      }
    } catch (error: any) {
      console.error("Save Error:", error);
      toast.error("Submission Failed", {
        description: error.message || "Something went wrong.",
      });
    } finally {
      setIsSaving(false);
    }
  };
  const onInvalid = (errors: any) => {
    console.error("🔴 Validation Errors:", errors);
    toast.error("Please fill all required fields (marked red)");
  };
  // --- Loading View ---
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading patient details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold font-sans">New Consultation</h1>
            {patient ? (
              <p className="text-muted-foreground">
                Patient:{" "}
                <span className="font-semibold text-foreground">
                  {patient.fullName}
                </span>
                ({patient.gender}, {patient.age})
              </p>
            ) : (
              <p className="text-destructive">Patient not found</p>
            )}
          </div>
        </div>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, onInvalid)}
          className="space-y-8"
        >
          {/* ZONE 1: VITALS */}
          <Card className="border-l-4 border-l-accent-foreground border-r-4 border-r-accent-foreground shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <ActivityIcon /> Vitals
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="vitals.bp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Blood Pressure</FormLabel>
                    <FormControl>
                      <Input placeholder="120/80" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vitals.weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight (kg)</FormLabel>
                    <FormControl>
                      <Input placeholder="70" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vitals.heartRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Heart Rate (bpm)</FormLabel>
                    <FormControl>
                      <Input placeholder="72" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* ZONE 2: DIAGNOSIS */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <ClipboardIcon /> Clinical Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4">
              <FormField
                control={form.control}
                name="observations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observations / Symptoms</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Patient complains of..."
                        className="h-20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="diagnosis"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Provisional Diagnosis</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Viral Fever"
                        className="text-lg font-medium"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* ZONE 3: PRESCRIPTION (Dynamic Table) */}
          <Card className="border-l-4 border-l-primary border-r-4 border-r-primary shadow-sm">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <PillIcon /> Prescription (Rx)
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  append({
                    type: "Tab",
                    name: "",
                    dosage: "",
                    frequency: "1-0-1",
                    timing: "After Food",
                    duration: "3 Days",
                    quantity: "",
                  })
                }
              >
                <Plus className="h-4 w-4 mr-2" /> Add Medicine
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground uppercase text-xs font-medium">
                    <tr>
                      <th className="p-3 w-16">Type</th>
                      <th className="p-3">Medicine Name</th>
                      <th className="p-3 w-24">Dosage</th>
                      <th className="p-3 w-32">Frequency</th>
                      <th className="p-3 w-32">Timing</th>
                      <th className="p-3 w-24">Duration</th>
                      <th className="p-3 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {fields.map((field, index) => (
                      <tr key={field.id} className="group hover:bg-muted/30">
                        {/* Type Select */}
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={`medicines.${index}.type`}
                            render={({ field }) => (
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="h-9 border-none shadow-none bg-transparent focus:ring-0">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {["Tab", "Cap", "Syp", "Inj", "Oint"].map(
                                    (t) => (
                                      <SelectItem key={t} value={t}>
                                        {t}
                                      </SelectItem>
                                    )
                                  )}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </td>

                        {/* Name Input */}
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={`medicines.${index}.name`}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <MedicineSearch
                                    value={field.value || ""}
                                    onSelect={(med) => {
                                      form.setValue(
                                        `medicines.${index}.name`,
                                        med.label
                                      );
                                      form.setValue(
                                        `medicines.${index}.type`,
                                        med.type as any
                                      );
                                      form.setValue(
                                        `medicines.${index}.dosage`,
                                        med.dosage
                                      );
                                    }}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </td>

                        {/* Dosage */}
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={`medicines.${index}.dosage`}
                            render={({ field }) => (
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="650mg"
                                  className="h-9 border-none shadow-none focus-visible:ring-0 bg-transparent"
                                />
                              </FormControl>
                            )}
                          />
                        </td>

                        {/* Frequency */}
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={`medicines.${index}.frequency`}
                            render={({ field }) => (
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <SelectTrigger className="h-9 border-none shadow-none bg-transparent focus:ring-0">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {[
                                    "1-0-1",
                                    "1-0-0",
                                    "0-0-1",
                                    "1-1-1",
                                    "SOS",
                                  ].map((f) => (
                                    <SelectItem key={f} value={f}>
                                      {f}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </td>

                        {/* Timing */}
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={`medicines.${index}.timing`}
                            render={({ field }) => (
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <SelectTrigger className="h-9 border-none shadow-none bg-transparent focus:ring-0">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {[
                                    "After Food",
                                    "Before Food",
                                    "Bedtime",
                                    "Empty Stomach",
                                  ].map((t) => (
                                    <SelectItem key={t} value={t}>
                                      {t}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </td>

                        {/* Duration */}
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={`medicines.${index}.duration`}
                            render={({ field }) => (
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="5 Days"
                                  className="h-9 border-none shadow-none focus-visible:ring-0 bg-transparent"
                                  onKeyDown={(e) => {
                                    if (
                                      e.key === "Enter" &&
                                      index === fields.length - 1
                                    ) {
                                      e.preventDefault();
                                      append({
                                        type: "Tab",
                                        name: "",
                                        dosage: "",
                                        frequency: "1-0-1",
                                        timing: "After Food",
                                        duration: "3 Days",
                                        quantity: "",
                                      });
                                    }
                                  }}
                                />
                              </FormControl>
                            )}
                          />
                        </td>

                        {/* Delete Button */}
                        <td className="p-2 text-center">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => remove(index)}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <FormField
                control={form.control}
                name="followUpDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Next Visit (Follow Up)</FormLabel>
                    <FormControl>
                      <DatePicker
                        // 1. Convert String -> Date for the UI
                        value={field.value ? new Date(field.value) : undefined}
                        // 2. Convert Date -> String for the Form/Backend
                        onChange={(date) =>
                          field.onChange(date ? date.toISOString() : undefined)
                        }
                        placeholder="Select follow-up date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          {/* FOOTER ACTIONS */}
          <div className="flex justify-end gap-4 sticky bottom-6 bg-background/80 p-4 border rounded-lg backdrop-blur-md shadow-2xl">
            <Button
              variant="outline"
              type="button"
              onClick={() => form.reset()}
            >
              Reset
            </Button>
            <Button
              type="submit"
              size="lg"
              disabled={isSaving}
              className=" hover:bg-secondary hover:text-black text-white shadow-md"
            >
              {isSaving ? (
                <Loader2 className="animate-spin mr-2" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save & Print Prescription
            </Button>
          </div>
        </form>
      </Form>

      {/* --- HIDDEN PRINT COMPONENT --- */}
      <div style={{ display: "none" }}>
        <PrintablePrescription
          ref={printRef}
          patient={patient}
          data={form.getValues()} // Passes current form data to printer
          doctor={{
            name: "Dr. Sharma",
            regNo: "TNMC/2024/123",
            specialization: "General Physician",
          }}
        />
      </div>
    </div>
  );
}

// Simple Icons
function ActivityIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
function ClipboardIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
    </svg>
  );
}
function PillIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
    >
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );
}

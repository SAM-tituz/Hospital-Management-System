import React from "react";
import { format } from "date-fns";

// Types matching your form values
interface PrescriptionProps {
  patient: any;
  doctor: any;
  data: any; // The form values (vitals, diagnosis, medicines)
}

export const PrintablePrescription = React.forwardRef<HTMLDivElement, PrescriptionProps>((props, ref) => {
  const { patient, doctor, data } = props;
  const today = new Date();

  return (
    <div ref={ref} className="w-full bg-white text-black p-0 mx-auto" style={{ width: "210mm", minHeight: "297mm" }}>
      
      {/* --- 1. HEADER (Letterhead) --- */}
      <div className="flex justify-between items-start border-b-4 border-slate-900 pb-6 mb-6 px-10 pt-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 bg-slate-900 text-white flex items-center justify-center font-bold rounded text-xl">H+</div>
            <h1 className="text-2xl font-bold font-serif uppercase tracking-wide">Swasthya Clinic</h1>
          </div>
          <p className="text-sm text-gray-600 max-w-[250px]">
            123, Health Avenue, Tech Park Road, Bangalore - 560001
          </p>
          <p className="text-sm text-gray-600 mt-1">Ph: +91 98765 43210</p>
        </div>

        <div className="text-right">
          <h2 className="text-xl font-bold font-sans text-slate-900">{doctor.name}</h2>
          <p className="text-sm font-semibold text-gray-600">{doctor.specialization}</p>
          <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">Reg No: {doctor.regNo}</p>
        </div>
      </div>

      {/* --- 2. PATIENT INFO STRIP --- */}
      <div className="mx-10 bg-slate-50 border border-slate-200 p-4 rounded-sm mb-8 flex justify-between text-sm">
        <div className="space-y-1">
          <p><span className="font-semibold text-gray-500 w-20 inline-block">Name:</span> <span className="font-bold text-lg">{patient?.fullName}</span></p>
          <p><span className="font-semibold text-gray-500 w-20 inline-block">Age/Sex:</span> {patient?.age} Yrs / {patient?.gender}</p>
        </div>
        <div className="space-y-1 text-right">
          <p><span className="font-semibold text-gray-500">Date:</span> {format(today, "dd MMM yyyy, hh:mm a")}</p>
          <p><span className="font-semibold text-gray-500">Patient ID:</span> <span className="font-mono">{patient?.id}</span></p>
        </div>
      </div>

      {/* --- 3. VITALS & DIAGNOSIS --- */}
      <div className="mx-10 mb-8 grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 border-b pb-1">Clinical Observations</h3>
          <p className="text-sm leading-relaxed mb-2"><span className="font-semibold">Diagnosis:</span> {data.diagnosis}</p>
          {data.observations && (
            <p className="text-sm text-gray-600 italic">"{data.observations}"</p>
          )}
        </div>
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 border-b pb-1">Vitals</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-500 block text-xs">BP</span>
              <span className="font-semibold">{data.vitals.bp || "-"}</span>
            </div>
            <div>
              <span className="text-gray-500 block text-xs">Weight</span>
              <span className="font-semibold">{data.vitals.weight ? `${data.vitals.weight} kg` : "-"}</span>
            </div>
            <div>
              <span className="text-gray-500 block text-xs">Heart Rate</span>
              <span className="font-semibold">{data.vitals.heartRate ? `${data.vitals.heartRate} bpm` : "-"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- 4. PRESCRIPTION TABLE --- */}
      <div className="mx-10 mb-12">
        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4 flex items-center">
          <span className="text-3xl mr-2">Rx</span> 
          <span className="text-sm font-sans font-normal text-gray-400 mt-2">/ Medications</span>
        </h3>

        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-800 text-slate-600">
              <th className="py-2 w-10">#</th>
              <th className="py-2">Medicine Name</th>
              <th className="py-2">Dosage</th>
              <th className="py-2">Frequency</th>
              <th className="py-2">Duration</th>
            </tr>
          </thead>
          <tbody className="text-slate-800">
            {data.medicines.map((med: any, i: number) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="py-3 font-semibold text-gray-400">{i + 1}.</td>
                <td className="py-3">
                  <span className="font-bold block">{med.name}</span>
                  <span className="text-xs text-gray-500 italic">{med.type} • {med.timing}</span>
                </td>
                <td className="py-3 font-medium">{med.dosage}</td>
                <td className="py-3 font-medium">{med.frequency}</td>
                <td className="py-3">{med.duration} <span className="text-gray-400 text-xs">({med.quantity || "-"})</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- 5. ADVICE & FOLLOW UP --- */}
      <div className="mx-10 mb-16 p-4 bg-slate-50 rounded border border-dashed border-slate-300">
        <div className="flex gap-2 mb-2">
          <span className="font-bold text-sm uppercase text-slate-500">Next Visit:</span>
          <span className="font-bold text-slate-900">
            {data.followUpDate ? format(new Date(data.followUpDate), "dd MMM yyyy") : "SOS / As needed"}
          </span>
        </div>
        <p className="text-xs text-gray-500">
          * Drink warm water. Avoid oily food. Complete the antibiotic course if prescribed.
        </p>
      </div>

      {/* --- 6. FOOTER --- */}
      <div className="mx-10 flex justify-between items-end pb-10 mt-auto">
        <div className="text-xs text-gray-400 max-w-[300px]">
          This prescription is automatically generated by Swasthya. 
          Valid without signature for non-scheduled drugs.
        </div>
        <div className="text-center">
          {/* Use an image tag here for signature if you have one */}
          <div className="h-12 w-32 mb-2"></div> 
          <p className="font-bold text-slate-900">{doctor.name}</p>
          <p className="text-xs text-gray-500">Signature</p>
        </div>
      </div>

    </div>
  );
});

PrintablePrescription.displayName = "PrintablePrescription";
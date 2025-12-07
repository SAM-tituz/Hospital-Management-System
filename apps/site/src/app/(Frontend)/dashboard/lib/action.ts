"use server";
import { retrieve, config } from "@utils/server";

// export async function getCountries(searchParams: string) {
//   const response = await retrieve(`${config.API_URL}/v1/addresses/countries?${searchParams}`);
//   if (!response.ok) {
//     return [];
//   }
//   const result = await response.json();
//   const {
//     data: { countries },
//   } = result as {
//     data: {
//       countries: Country[];
//     };
//   };
//   return countries;
// }

async function handleResponse(res: Response) {
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${res.status}`);
  }
  return res.json();
}

// --- Patient Service ---

export const searchPatients = async (query: {
  id?: string;
  name?: string;
  phone?: string;
}) => {
  const params = new URLSearchParams();
  if (query.id) params.append("id", query.id);
  if (query.name) params.append("name", query.name);
  if (query.phone) params.append("phone", query.phone);

  const res = await retrieve(
    `${config.API_URL}/v1/patient/search?${params.toString()}`,
    {
      method: "GET",
      // Next.js caching: Don't cache search results
      cache: "no-store",
    }
  );

  return handleResponse(res);
};
export const getMyHistory = async (patientId: string) => {
  const res = await retrieve(
    `${config.API_URL}/v1/visit/doctor-history?patientId=${patientId}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );
  return handleResponse(res); // 🟢 Fix 1
};

export const createVisit = async (data: any) => {
  const res = await retrieve(`${config.API_URL}/v1/visit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", 
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};
// ... existing imports

export const searchMedicines = async (query: string) => {
  // Don't search for tiny strings to save server load
  if (!query || query.length < 3) return []; 
  
  const res = await retrieve(`${config.API_URL}/v1/visit/medicines/search?q=${query}`, {
    method: "GET",
    cache: "no-store", 
  });
  return handleResponse(res);
};
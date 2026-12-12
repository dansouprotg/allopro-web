export interface VendorProfile {
  id: string;
  profession: string;
  description?: string | null;
  yearsOfExperience?: number | null;
  workHours?: string | null;
  images: string[];
  specialties: string[];
  ninVerified: boolean;
  averageRating: number;
  totalJobs: number;
  location?: string | null;
  isAvailable: boolean;
}

export interface VendorUser {
  id: string;
  firstName: string;
  lastName: string;
  profile?: VendorProfile | null;
}

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "https://api.allo-rapido.com";

export async function fetchVendors(
  specialty?: string,
  search?: string
): Promise<{ vendors: VendorUser[]; live: boolean }> {
  try {
    const params = new URLSearchParams();
    if (specialty) params.set("specialty", specialty);
    if (search) params.set("search", search);
    const query = params.toString();
    const url = `${API_URL}/api/vendors${query ? `?${query}` : ""}`;

    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      return { vendors: [], live: false };
    }
    const data = await res.json();
    return {
      vendors: Array.isArray(data.vendors) ? data.vendors : [],
      live: true,
    };
  } catch {
    return { vendors: [], live: false };
  }
}

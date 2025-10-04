import fs from "node:fs/promises";
import path from "node:path";

export type Location = {
  slug: string;
  name: string;
  address: string;
  postalCode: string;
  city: string;
  phone?: string;
  email?: string;
  lat?: number; 
  lon?: number;
  openingHours?: { day: string; opens: string; closes: string }[];
  services: string[];
  accessibility?: string[];
  heroImage?: string;
};

export type Service = {
  slug: "sanitaetshaus" | "rehatechnik" | "orthopaedietechnik" | "orthopaedieschuhtechnik";
  title: string;
  intro: string;
  benefits: string[];
  content?: string;
  categories?: {
    title: string;
    items: string[];
  }[];
  note?: string;
  steps?: { title: string; text: string }[];
  faqs?: { q: string; a: string }[];
  heroImage?: string;
};

export type AboutUsContent = {
  title: string;
  hero: {
    headline: string;
    intro: string;
  };
  mainContent: {
    section1: string;
    section2: string;
    section3: string;
  };
  stats: {
    number: string;
    label: string;
  }[];
  services: string[];
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

export async function getAllLocations(): Promise<Location[]> {
  try {
    const dir = path.join(CONTENT_DIR, "locations");
    const files = await fs.readdir(dir);
    const items = await Promise.all(files.filter(f => f.endsWith(".json")).map(async (f) => {
      const raw = await fs.readFile(path.join(dir, f), "utf8");
      return JSON.parse(raw) as Location;
    }));
    return items.sort((a, b) => a.name.localeCompare(b.name));
  } catch {
    return [];
  }
}

export async function getLocation(slug: string): Promise<Location | null> {
  try {
    const p = path.join(CONTENT_DIR, "locations", `${slug}.json`);
    const raw = await fs.readFile(p, "utf8");
    return JSON.parse(raw) as Location;
  } catch {
    return null;
  }
}

// Für Services im MVP: als JSON oder MDX; hier zeigen wir JSON-Variante:
export async function getAllServices(): Promise<Service[]> {
  // Einfachheit: vier statische Services, ggf. später aus Dateien/MDX laden
try {
  const dir = path.join(CONTENT_DIR, "services");
  const files = await fs.readdir(dir);
  const items = await Promise.all(files.filter(f => f.endsWith(".json")).map(async (f) => {
    const raw = await fs.readFile(path.join(dir, f), "utf8");
    return JSON.parse(raw) as Service;
  }));
  return items.sort((a, b) => a.title.localeCompare(b.title));
} catch {
  return [];
}
  
}

export async function getService(slug: Service["slug"]): Promise<Service | null> {
  const all = await getAllServices();
  return all.find(s => s.slug === slug) ?? null;
}

export async function getAboutUsContent(): Promise<AboutUsContent | null> {
  try {
    const dir = path.join(CONTENT_DIR, "about-us");
    const files = await fs.readdir(dir);
    const items = await Promise.all(files.filter(f => f.endsWith(".json")).map(async (f) => {
      const raw = await fs.readFile(path.join(dir, f), "utf8");
      return JSON.parse(raw) as AboutUsContent;
    }));
    return items[0];
  } catch {
    return null;
  }
}


import { getAllLocations } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationContactCard } from "@/components/contact/LocationContactCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontakt zu Sanitätshaus Mielke - 5 Standorte in Hessen. Orthopädietechnik, Rehatechnik und Orthopädieschuhtechnik. Beratung und Terminvereinbarung.",
  keywords: [
    "Sanitätshaus Mielke Kontakt",
    "Orthopädietechnik Beratung",
    "Rehatechnik Termin",
    "Sanitätshaus Mielke Telefon",
    "Hilfsmittelversorgung Beratung",
    "Prothesen Beratung",
    "Orthesen Termin"
  ],
  openGraph: {
    title: "Kontakt zu Sanitätshaus Mielke - Beratung & Termine",
    description: "Kontaktieren Sie uns für eine persönliche Beratung in Orthopädietechnik, Rehatechnik und Orthopädieschuhtechnik.",
  },
  alternates: {
    canonical: "/kontakt",
  },
};

export default async function ContactPage() {
  const locations = await getAllLocations();

  return (
    <>
      {/* Hero Section */}
    
      <Section title="Kontaktieren Sie uns!">
        <div className="text-center max-w-3xl mx-auto mb-12">
        
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <LocationContactCard key={location.slug} location={location} />
          ))}
        </div>
      </Section>

      {/* Contact Form */}
      <Section title="Nachricht senden" subdued>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Haben Sie Fragen zu unseren Leistungen oder benötigen Sie eine persönliche Beratung? 
              Füllen Sie einfach unser Kontaktformular aus.
            </p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}

import type { Location } from "@/lib/content";

export function HoursTable({ openingHours }: { openingHours: NonNullable<Location["openingHours"]> }) {
  return (
    <table className="w-full text-sm">
      <tbody>
        {openingHours.map((h) => (
          <tr key={h.day} className="border-b last:border-0">
            <td className="py-2 font-medium">{h.day}</td>
            <td className="py-2">{h.opens} – {h.closes}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


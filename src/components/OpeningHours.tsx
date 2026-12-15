import { site } from "@/lib/site";

/** Tabela de horário da loja, de segunda a domingo. */
export function OpeningHours({ className = "" }: { className?: string }) {
  return (
    <table className={`w-full max-w-sm text-left ${className}`}>
      <caption className="sr-only">Horário de funcionamento da loja em {site.address.city}</caption>
      <tbody>
        {site.openingHours.week.map(({ day, hours }) => (
          <tr key={day} className="border-b border-white/10 last:border-0">
            <th scope="row" className="py-1.5 pr-4 font-semibold text-foam/85">
              {day}
            </th>
            <td className={`py-1.5 text-right tabular-nums ${hours ? "font-bold" : "text-foam/55"}`}>{hours ?? "Fechado"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

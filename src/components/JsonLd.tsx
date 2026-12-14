/** Renderiza dados estruturados schema.org (recomendação oficial do Next.js). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // Escapa "<" para evitar injeção de HTML dentro do script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

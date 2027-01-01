// Structured data (schema.org JSON-LD): tells search engines what the page describes, in a
// form they read directly. It must match what the page shows. Check it with
// https://validator.schema.org or Google's Rich Results Test.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // "<" is escaped so a value can never close the <script> tag early
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

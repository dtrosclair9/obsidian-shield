// Server component — renders a <script type="application/ld+json"> block.
// Usage: <JsonLd data={organizationSchema()} />

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

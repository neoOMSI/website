export function BrandText({ text }: { text: string }) {
  const parts = text.split(/(neoOMSI)/g);
  return (
    <>
      {parts.map((part, i) =>
        part === "neoOMSI" ? (
          <span key={i}>
            <span class="brand-accent">neo</span>OMSI
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

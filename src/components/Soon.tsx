const SOON = '<SOON>';

// Shows the value, or a "To be updated soon" tag when the content says <SOON> (§12).
export default function Soon({ value, label }: { value: string; label?: string }) {
  if (value !== SOON) return <>{value}</>;
  return (
    <span className="soon">{label ? `${label}: to be updated soon` : 'To be updated soon'}</span>
  );
}

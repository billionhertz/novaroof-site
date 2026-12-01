export function OpenItem({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 rounded-md border border-dashed border-[#374151]/30 bg-[#F5F5F5] px-4 py-3 text-sm leading-relaxed text-[#1F2937]">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
        Still to confirm
      </span>
      {children}
    </p>
  );
}

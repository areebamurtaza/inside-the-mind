interface ChapterLabelProps {
  index: string;
  label: string;
  className?: string;
}

export function ChapterLabel({ index, label, className = '' }: ChapterLabelProps) {
  return (
    <div className={`flex items-center justify-center gap-3 font-mono text-xs tracking-widest uppercase ${className}`}>
      <span className="text-[#8b5cf6] font-semibold">{index}</span>
      <span className="h-[1px] w-6 bg-white/20" aria-hidden="true" />
      <span className="text-[#8a8a98]">{label}</span>
    </div>
  );
}
import { cn } from '@/lib/utils';

// Placeholder visual integrado. Reemplazar por <Image /> cuando haya fotos reales.
export function Placeholder({
  label,
  className,
  tone = 'pink'
}: {
  label?: string;
  className?: string;
  tone?: 'pink' | 'cream' | 'ink';
}) {
  const tones: Record<string, string> = {
    pink: 'from-accent/20 via-accent-soft to-cream',
    cream: 'from-cream via-white to-accent-soft/40',
    ink: 'from-ink/80 via-ink to-ink/90 text-white/70'
  };
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br ring-1 ring-black/5',
        tones[tone],
        className
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-[0.18] [background:radial-gradient(circle_at_30%_20%,#fff_0,transparent_40%),radial-gradient(circle_at_80%_70%,#fff_0,transparent_50%)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-sm tracking-wide opacity-50">{label || '🐾'}</span>
      </div>
    </div>
  );
}

/* hand-drawn leaf sprig, used as faint line-art at the edges of the header bars and section backgrounds */
export default function LeafSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M8 132C46 104 84 74 118 46c22-18 44-30 74-38" />
      <path d="M40 108c-10-22-6-44 10-58 6 22 2 42-10 58z" />
      <path d="M40 108c-2-18 3-36 10-58" />
      <path d="M70 84c-4-26 6-48 26-58 2 24-8 44-26 58z" />
      <path d="M70 84c2-20 10-40 26-58" />
      <path d="M62 92c24-2 44 8 54 26-24 4-42-6-54-26z" />
      <path d="M62 92c20 6 38 14 54 26" />
      <path d="M104 56c22-6 44 0 58 16-22 8-42 2-58-16z" />
      <path d="M104 56c20 2 40 8 58 16" />
      <path d="M128 38c2-20 16-34 36-36-2 20-16 32-36 36z" />
      <path d="M128 38c10-14 22-26 36-36" />
    </svg>
  );
}

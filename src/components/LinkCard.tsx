type LinkCardProps = {
  title: string;
  href: string;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ title, href, count, onClick }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex w-full items-center justify-center rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-14 py-[1.1rem] text-base font-medium text-foreground shadow-[var(--glass-shadow)] backdrop-blur-xl transition duration-300 hover:-translate-y-px hover:bg-[var(--glass-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0"
    >
      {title}
      <span className="absolute right-6 text-xs font-normal tabular-nums text-muted">
        {count}회
      </span>
    </a>
  );
}

type LinkCardProps = {
  title: string;
  href: string;
};

export default function LinkCard({ title, href }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center justify-center rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-6 py-[1.1rem] text-base font-medium text-foreground shadow-[var(--glass-shadow)] backdrop-blur-xl transition duration-300 hover:-translate-y-px hover:bg-[var(--glass-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0"
    >
      {title}
    </a>
  );
}

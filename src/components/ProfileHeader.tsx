import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/60 p-1.5 shadow-[0_14px_30px_-10px_rgba(168,102,56,0.45),0_2px_6px_rgba(168,102,56,0.12)] ring-1 ring-white/80 dark:bg-white/10 dark:ring-white/15">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover shadow-inner"
        />
      </div>
      <h1 className="mt-6 text-[1.65rem] font-bold tracking-tight text-foreground">
        {name}
      </h1>
      <p className="mt-2 max-w-[19rem] text-[0.95rem] leading-relaxed text-muted text-balance">
        {bio}
      </p>
    </header>
  );
}

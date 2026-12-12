import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

// 더미 데이터: 실제 내용은 나중에 교체
const profile = {
  name: "김 클로",
  bio: "세계 최강 바이브코더",
  imageSrc: "/profile.svg",
};

const links = [
  { id: "github", title: "GitHub", href: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", href: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", href: "https://example.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-12 sm:py-16">
      <ProfileHeader {...profile} />
      <ul className="mt-10 flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard title={link.title} href={link.href} />
          </li>
        ))}
      </ul>
    </main>
  );
}

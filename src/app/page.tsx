import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

// 더미 데이터: 실제 내용은 나중에 교체
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI개발에 관심이 많아요",
  imageSrc: "/profile-coding-cat.svg",
};

const links = [
  { id: "github", title: "🐱 깃허브", href: "https://github.com/mypetitmini" },
  { id: "linkedin", title: "LinkedIn", href: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", href: "https://example.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-7 py-16 sm:py-24">
      <ProfileHeader {...profile} />
      <ul className="mt-12 flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard title={link.title} href={link.href} />
          </li>
        ))}
      </ul>
    </main>
  );
}

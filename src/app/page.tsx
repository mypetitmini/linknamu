import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";

// 더미 데이터: 실제 내용은 나중에 교체
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI개발에 관심이 많아요",
  imageSrc: "/profile-coding-cat.svg",
};

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-7 py-16 sm:py-24">
      <ProfileHeader {...profile} />
      <LinkList />
    </main>
  );
}

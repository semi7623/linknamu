import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

// wireframe.png 레이아웃: 상단 원형 프로필 사진 → 이름 → 한 줄 소개 → 세로 링크 카드 3개
export default function Home() {
  return (
    <main className="flex flex-1 justify-center sm:items-center sm:py-10">
      <div className="flex w-full max-w-sm flex-1 flex-col px-8 pt-20 pb-12 sm:min-h-[720px] sm:flex-none sm:rounded-[2.5rem] sm:border-2 sm:border-foreground/80">
        <ProfileHeader profile={profile} />
        <ul className="mt-12 flex flex-col gap-6">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

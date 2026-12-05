import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.avatar}
        alt={`${profile.name} 프로필 사진`}
        width={208}
        height={208}
        preload
        className="h-44 w-44 rounded-full border-2 border-foreground/80 object-cover sm:h-52 sm:w-52"
      />
      <h1 className="mt-10 text-lg font-semibold tracking-wide sm:text-xl">{profile.name}</h1>
      <p className="mt-2 text-base text-foreground/80">{profile.bio}</p>
    </header>
  );
}

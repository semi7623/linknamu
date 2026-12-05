export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (변경하면 기존 집계와 분리됩니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 또는 외부 이미지 URL */
  avatar: string;
};

// TODO: 본인 정보로 수정하세요.
export const profile: Profile = {
  name: "한 강희",
  bio: "세계 최강 바이브코더",
  avatar: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/your-id" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/your-id" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

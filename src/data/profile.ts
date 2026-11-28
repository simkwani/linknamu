export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon: "instagram" | "blog" | "booking";
};

export const profile = {
  name: "심보관",
  bio: "Barber 유일 AI 자동화 사용",
  // public/ 폴더에 사진을 넣고 경로를 적어 주세요. 예: "/profile.jpg"
  image: "",
};

// 주소는 반드시 큰따옴표("...") 안에 적어 주세요.
export const links: LinkItem[] = [
  { id: "instagram", title: "인스타그램", url: "https://www.instagram.com/barber__sim/", icon: "instagram" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/barber_kwani", icon: "blog" },
  {
    id: "booking",
    title: "네이버 예약",
    url: "https://map.naver.com/p/entry/place/1989192721?lng=126.7282941&lat=37.3661995&placePath=%2Fstylist&entry=plt&searchType=place&c=15.00,0,0,3,dh",
    icon: "booking",
  },
];

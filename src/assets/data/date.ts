interface Post {
    bg_image: string;
    date: string;
    location: string;
    message: string;
    public: boolean;
}
  
interface PostData {
    memories: Post[];
}


export const postData: Record<string, PostData>  = {
    data: {
        memories: [
            {
                bg_image: "/images/date/0/0.jpg",
                date: "2025.10.12",
                location: "신촌",
                message: "신촌에서의 일주일 만의 만남",
                public: true,
            },
            {
                bg_image: "/images/date/1/0.jpg",
                date: "2025.10.27",
                location: "창동",
                message: "채민이는 과외가 끝난 뒤 창동에서 현수와 마라탕을 먹고 노래방 데이트",
                public: true,
            },
        ],
    },
  };
  
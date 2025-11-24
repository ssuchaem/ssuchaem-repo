import { usePublicStore } from "@/shared";
import { Header } from "@/widgets";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
interface Post {
    bg_image: string;
    date: string;
    location: string;
    message: string;
    public: boolean;
}

interface DatePageProps {
    posts: Post[];
}

const DatePage: React.FC<DatePageProps> = ({ posts }: DatePageProps) => {
    const navigate = useNavigate();
    const publicStore = usePublicStore();
    return (
      <>
        <Header />
        <PageWrapper>
          <Title>우리의 데이트 기록</Title>
          <AlbumGrid>
            {posts
              .filter((post) => {
                return publicStore.getPublic() ? post.public : true;
              })
              .map((post, index) => (
                <Card key={index} onClick={() => navigate(`/date/post/${index}`)}>
                  <Photo src={post.bg_image} alt="memory" />
                  <MemoryInfo>
                    <Date>{post.date}</Date>
                    <Location>{post.location}</Location>
                    <Message>{post.message}</Message>
                  </MemoryInfo>
                </Card>
            ))}
          </AlbumGrid>
        </PageWrapper>
      </>
    );
};
 


const PageWrapper = styled.div`
  padding: 60px 0px;
  background: linear-gradient(to bottom, #fff4f4, #ffe5f0);
  min-height: 100vh;
  text-align: center;
`;

const Title = styled.h1`
    font-size: 2.5rem;
    margin-bottom: 40px;
    color: #e91e63;
    font-family: 'Segoe UI', sans-serif;
    @media (max-width: 768px) {
        font-size: 1.8rem;
    }
`;

const AlbumGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    justify-content: flex-start;
    padding: 0 30px;

    @media (max-width: 768px) {
      gap: 16px;
      padding: 0 10px;
    }
`;

const Card = styled.div`
    width: 280px;
    background-color: white;
    border-radius: 20px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    transition: transform 0.3s ease;
    cursor: pointer;

    &:hover {
      transform: scale(1.03);
    }

    @media (max-width: 768px) {
      flex: 0 1 calc(50% - 10px); // 한 줄에 2개, 여백 고려
      width: auto;
    }
`;


const Photo = styled.img`
    width: 100%;
    height: 200px;
    object-fit: cover;
    @media (max-width: 768px) {
        height: 130px;
    }
`;

const MemoryInfo = styled.div`
    padding: 15px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
    @media (max-width: 768px) {
        padding: 4px;
    }
`;

const Date = styled.span`
    font-size: 0.9rem;
    color: #999;
    @media (max-width: 768px) {
        font-size: 0.8rem;
    }
`;

const Location = styled.span`
    font-size: 1rem;
    font-weight: bold;
    color: #444;
    @media (max-width: 768px) {
        font-size: 0.9rem;
    }
`;

const Message = styled.p`
    font-size: 0.95rem;
    color: #555;
    margin-top: 8px;
    line-height: 1.4;
    @media (max-width: 768px) {
        font-size: 0.85rem;
        margin-top: 4px;
    }
`;

export default DatePage;
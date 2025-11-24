import { useMemo, useEffect, useState, useRef } from "react";
import styled from "@emotion/styled";
import { Header } from "@/widgets";
import { useNavigate } from "react-router-dom";

const START_DATE = new Date("2022-11-18");
const UPCOMING_DAYS = [100, 200, 300, 365, 500, 600, 700, 800, 900, 1000];

export type ScrollDirection = "up" | "down";

export const useScrollDirection = (): ScrollDirection => {
    const [lastScrollY, setLastScrollY] = useState(0);
    const [direction, setDirection] = useState<ScrollDirection>("down");

    useEffect(() => {
        const handleScroll = () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY) {
            setDirection("down");
        } else if (currentScrollY < lastScrollY) {
            setDirection("up");
        }
        setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return direction;
};

const useInView = () => {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);
  
    const direction = useScrollDirection(); // ✅ 추가됨
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setVisible(entry.isIntersecting);
        },
        { threshold: 0.2 }
      );
  
      if (ref.current) observer.observe(ref.current);
      return () => {
        if (ref.current) observer.unobserve(ref.current);
      };
    }, []);
  
    return { ref, visible, direction };
  };
  
  


const AnniversaryPage = () => {
    const navigate = useNavigate();
    const today = new Date();

    const anniversaries = useMemo(() => {
        return UPCOMING_DAYS.map((day) => {
        const date = new Date(START_DATE);
        date.setDate(date.getDate() + day);

        const diffTime = date.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24));

        return {
            day,
            date: date.toLocaleDateString("ko-KR"),
            dday: diffDays === 0 ? ("D-DAY") : (diffDays < 0 ? `D+${Math.abs(diffDays)}` : `D-${diffDays}`),
        };
        })
    }, [today]);

    return (
        <>
            <Header />
            <Wrapper>
                <Title>💕 우리의 기념일</Title>
                <Sub>시작일: {START_DATE.toLocaleDateString("ko-KR")}</Sub>
                <CardContainer>
                {anniversaries.map((a) => {
                    const { ref, visible, direction } = useInView();
                    return (
                        <AnniversaryItem key={a.day} ref={ref}>
                            <Card
                                visible={visible}
                                direction={direction}
                                onClick={() => navigate(`/anniversary/${a.day}`)}
                            >
                                <h3>{a.day}일</h3>
                                <p>{a.date}</p>
                                <Dday>{a.dday}</Dday>
                            </Card>
                            <BackgroundImage visible={visible} direction={direction} src={`/images/${a.day}.jpeg`} alt={`${a.day}일`} />
                        </AnniversaryItem>
                    );
                })}
                </CardContainer>
            </Wrapper>
        </>
    );
};

export default AnniversaryPage;

const Wrapper = styled.div`
    padding: 2rem;
    text-align: center;
    background: linear-gradient(to bottom, #fff4f4, #ffe5f0);
    @media (max-width: 768px) {
        margin-top: 40px;
        padding: 1rem;
    }
`;

const Title = styled.h2`
    font-size: 2rem;
    color: #e91e63;
    margin-bottom: 0.5rem;
`;

const Sub = styled.p`
    font-size: 1rem;
    color: #666;
`;

const CardContainer = styled.div`
    margin-top: 2rem;
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
`;

const Card = styled.div<{ visible: boolean; direction: "up" | "down" }>`
    position: relative;
    cursor: pointer;
    background: #fff0f6;
    border: 2px solid #f8bbd0;
    border-radius: 16px;
    padding: 1rem;
    box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.1);
    opacity: ${({ visible }) => (visible ? 0.85 : 0)};
    transform: ${({ visible, direction }) =>
    visible
      ? "translateY(0)"
      : direction === "down"
      ? "translateY(40px)"
      : "translateY(-40px)"};
    transition: all 0.3s ease;
    z-index: 1;
    h3 {
        font-size: 1.2rem;
        margin-bottom: 0.5rem;
    }

    p {
        font-size: 1rem;
        margin-bottom: 0.5rem;
    }
`;

const AnniversaryItem = styled.div`
    position: relative;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    border-radius: 16px;
    &:hover {
        transform: scale(1.05); /* 5% 커짐 */
        box-shadow: 4px 4px 16px rgba(0, 0, 0, 0.2); /* 그림자 강조 */
    }
`;

const BackgroundImage = styled.img<{ visible: boolean; direction: "up" | "down" }>`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
    border-radius: 16px;
    opacity: ${({ visible }) => (visible ? 1 : 0)};
    transform: ${({ visible, direction }) =>
    visible
      ? "translateY(0)"
      : direction === "down"
      ? "translateY(40px)"
      : "translateY(-40px)"};
    transition: all 0.3s ease;
    
`;



const Dday = styled.div`
    background: #e91e63;
    color: white;
    font-weight: bold;
    padding: 0.25rem 0.5rem;
    border-radius: 12px;
    display: inline-block;
    font-size: 0.9rem;
`;

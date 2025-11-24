import { Header } from "@/widgets";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

// 기념일 타입 정의
type Anniversary = {
    title: string;
    date: string;
};

const anniversaries: Anniversary[] = [
    { title: "3주년", date: "2025-11-18" },
    { title: "1100일", date: "2025-11-21" },
    { title: "1200일", date: "2026-03-01" },
    { title: "1300일", date: "2026-06-09" },
    { title: "1400일", date: "2026-09-17" },
    { title: "4주년", date: "2026-11-18" },
    { title: "1500일", date: "2026-12-26" },
];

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

    const direction = useScrollDirection();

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

const AnimatedCard: React.FC<{ ann: any }> = ({ ann }) => {
    const { ref, visible, direction } = useInView();

    return (
        <UpcomingCard
            ref={ref}
            initial={{ y: direction === "down" ? -60 : 60, opacity: 0 }}
            animate={visible ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.3, ease: "easeOut" }}
        >
            <h3>{ann.title}</h3>
            <p>{ann.date}</p>
            <span>D-{ann.diff}</span>
        </UpcomingCard>
    );
};

const DdayPage = () => {
    const today = new Date();
    const coupleStart = new Date("2022-11-18");

    const currentDday = Math.floor(
        (today.getTime() - coupleStart.getTime()) / (1000 * 60 * 60 * 24) + 1
    );

    const upcoming = useMemo(() => {
        return anniversaries
        .map((ann) => {
            const target = new Date(ann.date);
            const diff = Math.ceil(
            (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
            );
            return { ...ann, diff };
        })
        .filter((ann) => ann.diff >= 0);
    }, [today]);


    return (
        <>
        <Header />
        <DdayContainer>
            {/* 하트 애니메이션 배경 */}
            <HeartsBackground>
                {Array.from({ length: 50 }).map((_, i) => (
                    <Heart key={i} delay={i * 2} left={`${10 + i * 10}%`} />
                ))}
            </HeartsBackground>

            <MainDday
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
            <DdayTitle>D+{currentDday}</DdayTitle>
            <SubTitle>우리가 함께한 날</SubTitle>
            <HeartsRow>
                <span>💛</span>
                <span>🧡</span>
                <span>💚</span>
            </HeartsRow>
            </MainDday>

            <SectionTitle
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
            >
            다가오는 기념일
            </SectionTitle>

            <UpcomingList>
            {upcoming.map((ann) => (
                <AnimatedCard key={ann.title} ann={ann} />
            ))}
            </UpcomingList>
        </DdayContainer>
        </>
    );
};

export default DdayPage;

/* 스타일 */
const DdayContainer = styled.div`
    background: linear-gradient(135deg, #ffe6f0, #e0f7fa);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 3rem 1.5rem;
    position: relative;
    @media (max-width: 768px) {
        width: 100vw;
        box-sizing: border-box;
    }
`;

const MainDday = styled(motion.div)`
    background: white;
    border-radius: 2rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    padding: 3rem 2rem;
    text-align: center;
    margin: 4rem 0 3rem 0;
    border: 3px solid #ff4081;
    width: 60%;
    z-index: 2;
    @media (max-width: 768px) {
        width: 80%;
        padding: 2rem 1.5rem;
    }
`;

const SectionTitle = styled(motion.h2)`
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    color: #333;
    z-index: 2;
`;

const UpcomingList = styled.div`
    display: grid;
    gap: 1.5rem;
    width: 100%;
    max-width: 600px;
    z-index: 2;
`;

const UpcomingCard = styled(motion.div)`
    background: #ffffffcc;
    backdrop-filter: blur(10px);
    border-radius: 1.5rem;
    padding: 1.5rem;
    box-shadow: 0 6px 20px rgba(0,0,0,0.1);
    border: 2px solid #ff80ab33;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    h3 {
        font-size: 1.4rem;
        color: #444;
    }

    p {
        color: #666;
        margin: 0.3rem 0;
    }

    span {
        display: inline-block;
        margin-top: 0.5rem;
        font-weight: bold;
        color: #ff4081;
    }
    @media (max-width: 768px) {
        padding: 1rem;
        h3 {
            font-size: 1.2rem;
        }
        p {
            font-size: 0.9rem;
            font-weight: bold;
        }
    }
`;


/* 하트 배경 */
const HeartsBackground = styled.div`
    position: absolute;
    inset: 0;
    display: flex;
    overflow: hidden;
    z-index: 0;
`;

const DdayTitle = styled.h1`
    font-size: 4.5rem;
    font-weight: bold;
    background: linear-gradient(45deg, #ff4081, #ff80ab, #ffb6c1);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shine 3s linear infinite;
    margin-bottom: 0.8rem;

    @keyframes shine {
        0% {
        background-position: 0 50%;
        }
        100% {
        background-position: 200% 50%;
        }
    }
    @media (max-width: 768px) {
        font-size: 3.5rem;
    }
`;

const SubTitle = styled.p`
    font-size: 1.5rem;
    font-family: "Comic Sans MS", cursive, sans-serif;
    color: #555;
    margin-bottom: 1.2rem;
    font-weight: bold;
    position: relative;

    &::after {
        content: "";
        display: block;
        width: 60%;
        height: 2px;
        margin: 0.5rem auto 0;
        background: linear-gradient(90deg, transparent, #ff80ab, transparent);
    }
`;

const HeartsRow = styled.div`
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    font-size: 1.5rem;
    margin-top: 0.5rem;

    span {
        animation: bounce 1.2s infinite alternate;
    }

    span:nth-of-type(2) {
        animation-delay: 0.3s;
    }

    span:nth-of-type(3) {
        animation-delay: 0.6s;
    }

    @keyframes bounce {
        from {
        transform: translateY(0);
        }
        to {
        transform: translateY(-8px);
        }
    }
`;

const Heart = styled.div<{ delay: number; left: string }>`
    position: absolute;
    bottom: -50px;
    left: ${({ left }) => left};
    font-size: 1.8rem;
    color: #ff4081;
    animation: float 12s infinite;
    animation-delay: ${({ delay }) => delay}s;

    @keyframes float {
        0% {
        transform: translateY(0) scale(0);
        opacity: 0.7;
        }
        50% {
        transform: translateY(-125vh) scale(0.8);
        opacity: 1;
        }
        100% {
        transform: translateY(-270vh) scale(1.2);
        opacity: 0.5;
        }
    }
    &::before {
        content: "💖";
    }
`;

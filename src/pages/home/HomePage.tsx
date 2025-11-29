import { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import { BookContainer, ChristmasTree, GeminiContainer, Header } from "@/widgets";
import { useNavigate } from "react-router-dom";
import { Stack } from "@/widgets/image/Stack";
import { EventContainer } from "@/widgets/event/EventContainer";
import { AnimatedSection, NoticeContainer } from "@/entities";

const images = ["/images/100.jpeg", "/images/200.jpeg", "/images/300.jpeg", "/images/365.jpeg", "/images/400.jpeg", "/images/date/1/3.jpg"];

const HomePage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const navigate = useNavigate();
    const isDragging = useRef(false);
    const startX = useRef(0);
    const currentX = useRef(0);
    const [isBookOpen, setIsBookOpen] = useState(false);
    const [isNotice, setIsNotice] = useState(true);
    
    const handleNavigateWithAnimation = (url: string) => {
        setIsBookOpen(true);

        setTimeout(() => {
            navigate(url);
        }, 600);
    };


    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseDown = (e: MouseEvent) => {
            isDragging.current = true;
            startX.current = e.clientX;
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;
            currentX.current = e.clientX;
        };

        const handleMouseUp = () => {
            if (!isDragging.current) return;
            const diff = currentX.current - startX.current;
        
            if (diff > 50) {
                setActiveIndex((prev) => Math.max(0, prev - 1));
            } else if (diff < -50) {
                setActiveIndex((prev) =>
                    prev === images.length - 1 ? 0 : Math.min(images.length - 1, prev + 1)
                );
            }
        
            isDragging.current = false;
            startX.current = 0;
            currentX.current = 0;
        };

        container.addEventListener("mousedown", handleMouseDown);
        container.addEventListener("mousemove", handleMouseMove);
        container.addEventListener("mouseup", handleMouseUp);

        return () => {
            container.removeEventListener("mousedown", handleMouseDown);
            container.removeEventListener("mousemove", handleMouseMove);
            container.removeEventListener("mouseup", handleMouseUp);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);
    

    return (
        <>
            <Header />
            <MainContainer onClick={() => setIsNotice(false)}>
                <GeminiContainer />
                <NoticeContainer isNotice={isNotice}>
                    <ChristmasTree />
                </NoticeContainer>
                <AnimatedSection>
                    <Stack
                        images={images}
                        activeIndex={activeIndex}
                        containerRef={containerRef}
                        onIndexChange={(index) => setActiveIndex(index)}
                    />
                </AnimatedSection>
                <AnimatedSection>
                    <BookContainer
                        isBookOpen={isBookOpen}
                        handleNavigateWithAnimation={handleNavigateWithAnimation}
                    />
                </AnimatedSection>
                <AnimatedSection>
                    <EventContainer/>
                </AnimatedSection>
            </MainContainer>
        </>
    );
};

const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow-y: scroll;
    scroll-snap-type: y mandatory;
    scroll-behavior: smooth;
    ::-webkit-scrollbar {
        display: none;
    }
`;

export default HomePage;
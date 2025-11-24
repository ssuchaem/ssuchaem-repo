// Stack.tsx
import styled from "@emotion/styled";
import { useState } from "react";
import { motion } from "framer-motion"; // framer-motion 활용 가능하면 더 좋음

interface StackProp {
    containerRef: React.RefObject<HTMLDivElement>;
    images: string[];
    activeIndex: number;
}

export const Stack = ({ containerRef, images, activeIndex }: StackProp) => {
    const [loaded, setLoaded] = useState<boolean[]>(new Array(images.length).fill(false));
    const allLoaded = loaded.every(Boolean);
    const handleImageLoad = (index: number) => {
        setLoaded((prev) => {
            const updated = [...prev];
            updated[index] = true;
            return updated;
        });
    };

    return (
        <StackBackground>
            <StackContainer>
                <StackCarousel ref={containerRef}>
                    {images.map((src, i) => (
                        <StackItem key={i} index={i} activeIndex={activeIndex}>
                            <img
                                src={src}
                                alt={`image-${i}`}
                                onLoad={() => handleImageLoad(i)}
                            />
                        </StackItem>
                    ))}
                </StackCarousel>
            </StackContainer>
            {allLoaded && (
                <DotContainer>
                    {images.map((_, i) => (
                        <Dot key={i} active={i === activeIndex} />
                    ))}
                </DotContainer>
            )}
        </StackBackground>
    );
};

// 스타일 업데이트
const StackBackground = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`;

const StackContainer = styled.div`
    position: relative;
    width: 100%;
    max-width: 800px;
    height: 450px;
    display: flex;
    justify-content: center;
    align-items: center;
    
    /* Glassmorphism Effect */
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    
    border-radius: 20px;
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
    overflow: hidden;
    
    @media (max-width: 768px) {
        width: 90%;
        height: 300px;
    }
`;

const StackCarousel = styled.div`
    position: relative;
    width: 200px;
    height: 300px;
    perspective: 1000px; /* 3D 효과 강화 */
    @media (max-width: 768px) {
        width: 180px;
        height: 220px;
    }
`;

const StackItem = styled.div<{ index: number; activeIndex: number }>`
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    transition: all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1); /* 부드러운 이징 */
    
    border-radius: 16px;
    border: ${({ index, activeIndex }) => index === activeIndex ? "4px solid rgba(255, 255, 255, 0.8)" : "1px solid rgba(255,255,255,0.2)"};
    
    /* 그림자 개선 */
    box-shadow: ${({ index, activeIndex }) =>
        index === activeIndex 
            ? "0 20px 50px rgba(0,0,0,0.3)" 
            : "0 10px 20px rgba(0,0,0,0.1)"};

    left: 50%;
    transform: ${({ index, activeIndex }) => {
        const diff = index - activeIndex;
        // 간격 조정 및 회전 효과 추가
        const offset = diff * 240; 
        const scale = Math.max(1 - Math.abs(diff) * 0.15, 0.8);
        const rotate = diff * 5; // 약간의 회전 추가
        const zIndexOffset = Math.abs(diff) * -50; // Z축 깊이감
        
        return `translateX(-50%) translateX(${offset}px) translateZ(${zIndexOffset}px) rotateY(${rotate}deg) scale(${scale})`;
    }};

    opacity: ${({ index, activeIndex }) => Math.abs(index - activeIndex) > 2 ? 0 : 1};
    z-index: ${({ index, activeIndex }) => 100 - Math.abs(index - activeIndex)};
    pointer-events: ${({ index, activeIndex }) => index === activeIndex ? "auto" : "none"};
    
    & > img {
        width: 100%;
        height: 100%;
        border-radius: 12px;
        object-fit: cover;
    }

    @media (max-width: 768px) {
         transform: ${({ index, activeIndex }) => {
            const diff = index - activeIndex;
            const offset = diff * 140;
            const scale = Math.max(1 - Math.abs(diff) * 0.2, 0.7);
            return `translateX(-50%) translateX(${offset}px) scale(${scale})`;
        }};
    }
`;

// DotContainer, Dot은 기존 코드 유지 혹은 색상만 미세 조정
const DotContainer = styled.div`
    display: flex;
    margin-top: 30px;
    gap: 12px;
`;
const Dot = styled.div<{ active: boolean }>`
    width: ${({ active }) => (active ? "30px" : "8px")}; /* 활성 상태일 때 길어지게 */
    height: 8px;
    border-radius: 4px;
    background-color: ${({ active }) => (active ? "#fff" : "rgba(255,255,255,0.4)")};
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    transition: all 0.3s ease;
`;
import styled from "@emotion/styled";
import { useState } from "react";

interface StackProp {
    containerRef: React.RefObject<HTMLDivElement>;
    images: string[];
    activeIndex: number;
    onIndexChange: (index: number) => void; 
}

export const Stack = ({ containerRef, images, activeIndex, onIndexChange }: StackProp) => {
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
                        <StackItem 
                            key={i} 
                            index={i} 
                            activeIndex={activeIndex} 
                            total={images.length}
                        >
                            <img
                                src={src}
                                alt={`image-${i}`}
                                decoding="async"
                                loading="lazy"
                                onLoad={() => handleImageLoad(i)}
                                onClick={() => onIndexChange(i)}
                            />
                        </StackItem>
                    ))}
                </StackCarousel>
            </StackContainer>
            
            {allLoaded && (
                <DotContainer>
                    {images.map((_, i) => (
                        <Dot 
                            key={i} 
                            active={i === activeIndex} 
                            onClick={() => onIndexChange(i)} 
                        />
                    ))}
                </DotContainer>
            )}
        </StackBackground>
    );
};

const StackBackground = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    @media (max-width: 768px) {
        padding-bottom: 140px;
    }
`;

const StackContainer = styled.div`
    position: relative;
    width: 100%;
    // max-width: 800px;
    height: 500px;
    display: flex;
    justify-content: center;
    align-items: center;
    
    background: rgba(255, 255, 255, 0.25);
    border: 1px solid rgba(255, 255, 255, 0.3);
    // border-radius: 20px;
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
    
    perspective: 1200px;
    overflow: hidden;

    @media (max-width: 768px) {
        width: 90%;
        height: 350px;
        border-radius: 20px;
    }
`;

const StackCarousel = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    transform-style: preserve-3d;
`;

const StackItem = styled.div<{ index: number; activeIndex: number; total: number }>`
    position: absolute;
    width: 180px;
    height: 180px;
    top: 50%;
    left: 50%; 
    border-radius: 12px;
    will-change: transform, opacity;
    transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.6s ease;

    transform: ${({ index, activeIndex, total }) => {
        const theta = 360 / total;
        const angle = theta * (index - activeIndex);
        const isActive = index === activeIndex;
        const baseRadius = 350; 
        const radius = isActive ? baseRadius + 60 : baseRadius; 
        const scale = isActive ? 1.3 : 0.85; 

        return `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px) scale(${scale})`;
    }};

    opacity: ${({ index, activeIndex, total }) => {
        const diff = Math.abs(index - activeIndex);
        const distance = Math.min(diff, total - diff); 
        return index === activeIndex ? 1 : Math.max(0.5 - distance * 0.2, 0.1);
    }};

    z-index: ${({ index, activeIndex, total }) => {
        const diff = Math.abs(index - activeIndex);
        const distance = Math.min(diff, total - diff);
        return index === activeIndex ? 1000 : 100 - distance;
    }};

    border: ${({ index, activeIndex }) => 
        index === activeIndex ? "3px solid #fff" : "1px solid rgba(255,255,255,0.1)"};
    
    box-shadow: ${({ index, activeIndex }) =>
        index === activeIndex 
            ? "0 10px 30px rgba(0, 0, 0, 0.3)" 
            : "0 4px 10px rgba(0,0,0,0.1)"};

    filter: ${({ index, activeIndex }) => 
        index === activeIndex 
            ? "brightness(1.05)" 
            : "brightness(0.6) grayscale(0.8)"};

    & > img {
        width: 100%;
        height: 100%;
        border-radius: 10px;
        object-fit: cover;
    }

    @media (max-width: 768px) {
        width: 160px;
        height: 160px;
        transform: ${({ index, activeIndex, total }) => {
            const theta = 360 / total;
            const angle = theta * (index - activeIndex);
            const isActive = index === activeIndex;
            
            const radius = isActive ? 200 : 160; 
            const scale = isActive ? 1.2 : 0.9;
            
            return `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px) scale(${scale})`;
        }};
    }
`;

const DotContainer = styled.div`
    display: flex;
    margin-top: 20px;
    gap: 12px;
    z-index: 10;
`;

const Dot = styled.div<{ active: boolean }>`
    width: ${({ active }) => (active ? "30px" : "8px")};
    height: 8px;
    border-radius: 4px;
    background-color: ${({ active }) => (active ? "#fff" : "rgba(255,255,255,0.4)")};
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    transition: all 0.3s ease;
    cursor: pointer; 
    
    &:hover {
        background-color: #fff;
        transform: scale(1.2);
    }
`;
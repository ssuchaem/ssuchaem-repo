import styled from "@emotion/styled";
import { useState } from "react";

interface StackProp {
    containerRef: React.RefObject<HTMLDivElement>;
    images: string[];
    activeIndex: number;
}
export const Stack = ( {containerRef, images, activeIndex} : StackProp ) => {
    const [loaded, setLoaded] = useState<boolean[]>(new Array(images.length).fill(false));

    const allLoaded = loaded.every(Boolean);

    const handleImageLoad = (index: number) => {
        setLoaded(prev => {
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
    )
}

const StackBackground = styled.div`
    width: 100%;
    height: 100%;
    position: relative;
    top: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
`;
const StackContainer = styled.div`
    position: relative;
    width: 100%;
    height: 420px;
    display: flex;
    justify-content: center;
    background: rgba(255, 255, 255, 0.4);
    align-items: center;
    overflow: hidden;
    border-radius: 5px;
    box-shadow: inset 0 5px 20px rgba(0, 0, 0, 0.3);
    transition: all 0.5s ease-in-out;
    @media (max-width: 768px) {
        width: 80%;
        height: 240px;
        margin-top: 70px;
        padding-top: 0px;
        border-radius: 10px;
        box-shadow: inset 0 5px 20px rgba(0, 0, 0, 0.3);
    }
`;

const StackCarousel = styled.div`
    position: relative;
    width: 200px;
    height: 300px;
    @media (max-width: 768px) {
        width: 300px;
        overflow: hidden;
        margin-top: 30px;
        border-radius: 8px;
        height: 100%;
    }
`;

const StackItem = styled.div<{ index: number; activeIndex: number }>`
    position: absolute;
    top: 0;
    width: 300px;
    height: 100%;
    transition: all 0.6s ease;
    border: ${({ index, activeIndex }) => `1px solid ${index === activeIndex ? "rgb(214, 113, 113)" : "transparent"}`};
    border-radius: 12px;
    box-shadow: ${({ index, activeIndex }) =>
        index === activeIndex ? "0 4px 12px rgba(0, 0, 0, 0.3)" : "none"};

    left: 50%;
    transform: ${({ index, activeIndex }) => {
        const diff = index - activeIndex;
        const offset = diff * 220;
        const scale = Math.max(1.2 - Math.abs(diff) * 0.2, 0.7);
        return `translateX(-50%) translateX(${offset}px) scale(${scale})`;
    }};

    opacity: ${({ index, activeIndex }) =>
        Math.abs(index - activeIndex) > 2 ? 0 : 1};
    z-index: ${({ index, activeIndex }) => 10 - Math.abs(index - activeIndex)};
    pointer-events: ${({ index, activeIndex }) =>
        index === activeIndex ? "auto" : "none"};
    & > img {
        width: 100%;
        height: 100%;
        border-radius: 12px;
        object-fit: cover;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
    @media (max-width: 768px) {
        left: 50%;
        width: 180px;
        height: 180px;
        margin-top: 10px;
        transform: ${({ index, activeIndex }) => {
            const diff = index - activeIndex;
            const offset = diff * 160;
            const scale = Math.max(1.1 - Math.abs(diff) * 0.15, 0.7);
            return `translateX(-50%) translateX(${offset}px) scale(${scale})`;
        }};
        border-radius: 8px;
        & > img {
            border-radius: 8px;
        }
    }
`;


const DotContainer = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 20px;
    align-items: center;
    gap: 12px;
    transition: all 0.5s ease-in-out;
`;

const Dot = styled.div<{ active: boolean }>`
    width: ${({ active }) => (active ? "10px" : "6px")};
    height: ${({ active }) => (active ? "10px" : "6px")};
    border-radius: 50%;
    background-color: ${({ active }) => (active ? "rgb(0, 255, 255)" : "rgb(122, 122, 122)")};
    transition: background-color 0.3s;
    transition: width 0.3s, height 0.3s;
    @media (max-width: 768px) {
        width: ${({ active }) => (active ? "8px" : "5px")};
        height: ${({ active }) => (active ? "8px" : "5px")};
    }
`;
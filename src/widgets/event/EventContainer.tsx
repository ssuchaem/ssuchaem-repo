import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

export const EventContainer = () => {
    const [visible, setVisible] = useState(false);
    const [ref, inView] = useInView({ threshold: 0.4 });

    useEffect(() => {
        if (inView) {
            setVisible(true);
        }
    }, [inView]);

    return (
        <Event ref={ref}>
            <EventSubContainer>
                <EventNotice className={`${visible ? "visible delay-4" : "delay-4"}`}>
                    {"2022년 11월 18일 우리가 사귄 날"}
                </EventNotice>
                <EventNotice className={`${visible ? "visible delay-3" : "delay-3"}`}>
                    {"2022년 03월 20일 우리가 만난 날"}
                </EventNotice>
                <EventNotice className={`${visible ? "visible delay-2" : "delay-2"}`}>
                    {"2003년 07월 15일 채민 탄생"}
                </EventNotice>
                <EventNotice className={`${visible ? "visible delay-1" : "delay-1"}`}>
                    {"2002년 06월 25일 현수 탄생"}
                </EventNotice>
            </EventSubContainer>
        </Event>
    )
}

const Event = styled.div`
    position: relative;
    width: 100%;
    bottom: 0;
    height: 100vh;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    pointer-events: none;
`;

const EventNotice = styled.div`
    transform: translateY(100px);
    background-color: rgba(255, 248, 220, 0.95);
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 16px 24px;
    font-size: 1rem;
    color: #333;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    opacity: 0;
    transition: all 0.5s ease-in-out;

    &.visible {
        opacity: 1;
        transform: translateY(0px);
    }

    @media (max-width: 768px) {
        font-size: 0.9rem;
        padding: 12px 16px;
    }
    &.delay-4 {
        transition-delay: 0.1s;
    }
    &.delay-3 {
        transition-delay: 0.2s;
    }
    &.delay-2 {
        transition-delay: 0.3s;
    }
    &.delay-1 {
        transition-delay: 0.4s;
    }

`;

const EventSubContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding-bottom: 20px;
`;


import { PAGE_URL } from "@/shared";
import { PostitContainer, PostitSubContainer } from "@/entities";
import styled from "@emotion/styled";

interface BookProp {
    isBookOpen: boolean;
    handleNavigateWithAnimation: (url: string) => void;
}
export const BookContainer = ( {isBookOpen, handleNavigateWithAnimation} : BookProp ) => {
    return (
        <BookWrapper>
            <BookBack/>
            <Book
                className={`${isBookOpen ? "open" : ""}`}
            >
                <LeftPanel>
                    <br />
                    ❤️기록 보관소💕
                    <PolaroidImage src="/images/pokemon.png" alt="pokemon" />
                </LeftPanel>
                <PostitContainer
                    top="260px"
                    left="460px"
                    bgColor="rgba(107, 255, 53, 1);"
                    onClick={() => {
                        handleNavigateWithAnimation(PAGE_URL.DATE);
                    }}
                >
                    <PostitSubContainer>데이트</PostitSubContainer>
                </PostitContainer>
                <PostitContainer
                    top="180px"
                    left="460px"
                    bgColor="rgb(225, 255, 53);"
                    onClick={() => {
                        handleNavigateWithAnimation(PAGE_URL.CALENDAR);
                    }}
                >
                    <PostitSubContainer>캘린더</PostitSubContainer>
                </PostitContainer>
                <PostitContainer
                    top="100px"
                    left="460px"
                    bgColor="rgb(255, 193, 112);"
                    onClick={() => {
                        handleNavigateWithAnimation(PAGE_URL.ANNIVERSARY);
                    }}
                >
                    <PostitSubContainer>기념일</PostitSubContainer>
                </PostitContainer>
                <PostitContainer
                    top="20px"
                    left="460px"
                    bgColor="rgb(255, 112, 112);"
                    onClick={() => {
                        handleNavigateWithAnimation(PAGE_URL.TRAVEL);
                    }}
                >
                    <PostitSubContainer>여행</PostitSubContainer>
                </PostitContainer>
            </Book>
         </BookWrapper>
    )
}

const PolaroidImage = styled.img`
    width: 200px;
    height: 200px;
    object-fit: cover;
    border: 8px solid #fff;
    border-bottom: 25px solid #fff; // 폴라로이드 느낌
    box-shadow: 0 4px 15px rgba(0,0,0,0.15);
    transform: rotate(-5deg);
    position: absolute;
    transition: transform 0.3s;
    top: 170px;
    &:hover {
        transform: rotate(0deg) scale(1.05);
    }
    @media (max-width: 768px) {
        width: 120px;
        top: 100px;
    }
`;


const Book = styled.div`
    position: absolute;
    z-index: 1;
    transform-origin: left center;
    transition: all 0.5s ease-in-out;

    &.open {
        animation: bookOpen 1s forwards;
    }

    @keyframes bookOpen {
        0% {
            transform: translateY(0px) scaleX(1) rotateY(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(0px) scaleX(0.1) rotateY(90deg);
            opacity: 0;
        }
    }
`;
const BookBack = styled.div`
    position: absolute;
    width: 470px;
    height: 74vh;
    background: rgb(222, 222, 222);
    border-radius: 12px;
    box-shadow: 8px 0 20px rgba(0, 0, 0, 0.15);
    z-index: 0;

    @media (max-width: 768px) {
        width: 240px;
        height: 367px;
    }
`;



const LeftPanel = styled.div`
    position: relative;
    width: 430px;
    height: 70vh;
    font-weight: bold;

    background: rgb(233, 249, 250);
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    box-shadow: 8px 0 15px rgba(0, 0, 0, 0.2);

    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 30px;
    padding-left: 20px;
    padding-right: 20px;
    font-family: "Times New Roman", Times, serif;

    border: 1px solid rgba(0, 0, 0, 0.28);
    &::before {
        content: '';
        position: absolute;
        left: 40px;
        top: 10px;
        bottom: 10px;
        width: 2px;
        background-color: rgba(0, 0, 0, 0.08);
    }

    @media (max-width: 768px) {
        width: 220px;
        height: 340px;
        padding: 10px;
        font-size: 0.9rem;
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
        &::before {
            left: 20px;
            top: 5px;
            bottom: 5px;
        }
    }
`;

const BookWrapper = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
`;
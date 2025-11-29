import { PAGE_URL } from "@/shared";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import { H1 } from "@/entities/font/font";
import { useMemo } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { TiWeatherSunny } from "react-icons/ti";

const calculateDday = (targetDate: string) => {
    const now = new Date();
    const target = new Date(targetDate);
    const diffTime = target.getTime() - now.getTime() - 24*60*60*1000;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 ? `D-${diffDays}` : `D+${Math.abs(diffDays)}`;
};



export const Header = () => {
    const navigate = useNavigate();
    const dDay = useMemo(() => calculateDday("2022-11-18"), []);

        
    return (
        <HeaderContainer>
            
            {window.location.pathname !== PAGE_URL.HOME ? (
                <BackBtn
                    onClick={() => {
                        navigate(-1);
                    }}
                />
            ) : (
                <>
                    <Sunny onClick={() => navigate(PAGE_URL.WEATHER)}/>
                </>
            )}
            <CenterTitle
                onClick={() => {
                    if (window.location.pathname !== PAGE_URL.HOME) {
                        navigate(PAGE_URL.HOME);
                    }
                    else {
                        navigate(PAGE_URL.AUTH);
                    }
                }}
            >
                HYOUNSOO ❤️ CHAIMIN
            </CenterTitle>
            {window.location.pathname === PAGE_URL.DDAY ? (
                <>
                </>
            ) : ( 
                <DdayBox onClick={() => navigate(PAGE_URL.DDAY)}>{dDay}</DdayBox>
            )}
        </HeaderContainer>
    );
};

const HeaderContainer = styled.header`
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    width: 100%;
    height: 55px;
    background-color: rgba(0, 0, 0, 1);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.7);
    border-radius: 0px 0px 8px 8px;
    color: #fff;
    font-size: 0.6rem;
    z-index: 99;

    @media (max-width: 768px) {
        height: 53px;
        width: 100vw;
    }
`;

const CenterTitle = styled(H1)`
    cursor: pointer;
    z-index: 1;
    @media (max-width: 768px) {
        font-size: 1rem;
        margin-left: 30px;
    }
`;

const DdayBox = styled.div`
    position: absolute;
    right: 16px;
    font-weight: bold;
    font-size: 0.9rem;
    color: #ffcccb;

    @media (max-width: 768px) {
        font-size: 0.6rem;
        right: 12px;
    }
`;

const BackBtn = styled(IoIosArrowBack)`
    display: none;

    @media (max-width: 768px) {
        display: block;
        position: absolute;
        left: 5px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 1.8rem;
        color: rgb(193, 193, 193);
        cursor: pointer;
        z-index: 100;

        &:hover {
            color: #ffcccb;
        }
    }
`;

const Sunny = styled(TiWeatherSunny)`
    position: absolute;
    left: 10px;
    font-size: 1.8rem;
    color: #ffcccb;

    @media (max-width: 768px) {
        font-size: 1.2rem;
    }
`;



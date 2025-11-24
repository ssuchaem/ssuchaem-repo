import styled from "@emotion/styled";

export const MainContainer = styled.div`
    display: flex;
    position: relative;
    flex-direction: column;
    height: 100%;
    background-color: #f9f9f9;
    color: black;
`;
    
export const NoticeContainer = styled.div<{isNotice: boolean}>`
    display: flex;
    justify-content: center;
    position: relative;
    z-index: 100;
    top: 50%;
    align-items: center;
    padding: 10px;
    background-color: #fff6d3ff;
    color: black;
    width: 50%;
    min-height: 200px;
    left: 20%;
    border: 2px solid #ffec99;
    border-radius: 10px;
    font-size: 1.2rem;
    font-weight: bold;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    opacity: ${(props) => (props.isNotice ? 1 : 0)};
    transition: opacity 0.1s ease-in-out;
    @media (max-width: 768px) {
        width: 80%;
        min-height: 400px;
        left: 6%;
        top: 70%;
        font-size: 1rem;
    }
`;
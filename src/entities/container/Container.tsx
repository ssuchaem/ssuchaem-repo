import styled from "@emotion/styled";

export const SubjectContainer = styled.div`
    display: flex;
    width: auto;
    padding: 0px 10px 0px 10px;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    background-color: #f0f0f0;
    margin: 10px;
    border-radius: 20px;
    cursor: pointer;
    
    &:hover {
        background-color: #e0e0e0;
    }
`;

export const Image = styled.img`
    width: 15vw;
    height: auto;
    border-radius: 20px;
    transition: transform 0.3s ease;
    &:hover {
        transform: scale(1.05);
    }
`;

export const HomeBackground = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100vw;
    height: 130vh;
    font-size: 2rem;
    color: #333;
    background: linear-gradient(to bottom, #fff4f4, #ffe5f0);
    @media (max-width: 768px) {
        height: 100vh;
    }
`

export const Card = styled.div`
    width: 300px;
    height: 300px;
    border-radius: 20px;
    background-color: #FFFFFF;
`
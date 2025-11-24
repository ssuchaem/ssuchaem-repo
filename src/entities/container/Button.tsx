import styled from "@emotion/styled";

type ButtonProps = {
    top: string;
    left: string;
    bgColor: string;
};
  

export const PostitContainer = styled.div<ButtonProps>`
    position: absolute;
    width: 50px;
    height: 100px;
    top: ${(props) => props.top};
    left: ${(props) => props.left};
    background-color: ${(props) => props.bgColor};
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    display: flex;
    font-size: 1.2rem;
    font-weight: bold;
    cursor: pointer;
    writing-mode: vertical-rl;
    text-orientation: mixed;
    transition: transform 0.2s ease;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    z-index: -1;
    &:hover {
        transform: translateX(10px);
    }

    @media (max-width: 768px) {
        width: 30px;
        height: 60px;
        font-size: 0.8rem;
        left: ${(props) => parseInt(props.left) - 222 + "px"};
        top: ${(props) => parseInt(props.top)/1.4 + "px"};
        &:hover {
            transform: translateX(0px);
        }
    }
`;



export const PostitSubContainer = styled.div`
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;
export const ButtonContainer = styled.div`
    width: 20%;
    height: 50px;
    display: flex;
    background: linear-gradient(to right, #ff7e5f, #feb47b);
    border-radius: 10px;
    justify-content: center;
    font-size: 1.2rem;
    align-items: center;
    font-weight: bold;
    position: absolute;
    top: 600px;
    left: 60%;
    cursor: pointer;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    @media (max-width: 768px) {
        width: 140px;
        height: 40px;
        font-size: 0.8rem;
    }
`;

interface ToggleProps {
    isOn: boolean;
    onToggle: () => void;
}

export const ToggleSwitch: React.FC<ToggleProps> = ({ isOn, onToggle }) => {
  return (
    <SwitchWrapper onClick={onToggle}>
      <Label isOn={!isOn}>국내</Label>
      <SwitchTrack isOn={isOn}>
        <SwitchThumb isOn={isOn} />
      </SwitchTrack>
      <Label isOn={isOn}>국외</Label>
    </SwitchWrapper>
  );
};

const SwitchWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
`;

const Label = styled.span<{ isOn?: boolean }>`
    font-weight: bold;
    font-size: 1rem;
    opacity: ${(props) => (props.isOn ? 1 : 0)};
    visibility: ${(props) => (props.isOn ? "visible" : "hidden")};
    transition: opacity 0.3s ease;
    @media (max-width: 768px) {
        font-size: 0.8rem;
    }
`;

const SwitchTrack = styled.div<{ isOn: boolean }>`
    width: 60px;
    height: 30px;
    background-color: ${(props) => (props.isOn ? "rgb(255, 136, 192)" : "rgb(255, 19, 129)")};
    border-radius: 30px;
    position: relative;
    transition: background-color 0.3s;
    //안쪽과 바깥쪽 그림자
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3), inset 0 0 5px rgba(0, 0, 0, 0.3);
    @media (max-width: 768px) {
        width: 50px;
        height: 25px;
    }
`;

const SwitchThumb = styled.div<{ isOn: boolean }>`
    width: 24px;
    height: 24px;
    background-color: white;
    border-radius: 50%;
    position: absolute;
    top: 3px;
    left: ${(props) => (props.isOn ? "32px" : "3px")};
    transition: left 0.3s;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.4);
    @media (max-width: 768px) {
        width: 20px;
        height: 20px;
        top: 2px;
        left: ${(props) => (props.isOn ? "26px" : "2px")};
    }
`;
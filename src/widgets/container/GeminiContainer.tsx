import React, { useState, useEffect, useRef, FC } from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import {
  GoogleGenerativeAI,
  ChatSession,
} from "@google/generative-ai";
import { PiPaperPlaneTilt } from "react-icons/pi";
import { postData } from "@/assets/data/date";


const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

type MessageRole = "user" | "model";

interface Message {
  role: MessageRole;
  text: string;
}

interface ChatWindowContainerProps {
  isOpen: boolean;
}

interface MessageProps {
  role: MessageRole;
}

const geminiAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const rotateAnimation = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const clickAnimation = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.92);
  }
  100% {
    transform: scale(1);
  }
`;

interface GeminiButtonContainerProps {
  isAnimating: boolean;
}

const DefaultMicrophoneIcon = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(
    closest-side,
    #8e44ad,
    #3498db,
    #e74c3c,
    #f1c40f,
    #2ecc71
  );
  background-size: 400% 400%;
  animation: ${geminiAnimation} 20s ease infinite, ${rotateAnimation} 10s linear infinite;
  opacity: 1;
  transition: opacity 0.3s ease-in-out;
  z-index: 1;
  box-shadow: 0 0 20px rgba(0, 0, 0, 1);
`;

const GeminiOrb = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(
    #8e44ad,
    #3498db,
    #e74c3c,
    #f1c40f,
    #2ecc71
  );
  background-size: 400% 400%;
  animation: ${geminiAnimation} 20s ease infinite, ${rotateAnimation} 10s linear infinite;
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
  z-index: 1;
`;

const GeminiButtonContainer = styled.div<GeminiButtonContainerProps>`
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;

    animation: ${(props) => (props.isAnimating ? clickAnimation : "none")} 0.3s ease-in-out;
    border-radius: 50%;
    background-color: #ffffff;
    box-shadow: 3px 14px 20px rgba(0, 0, 0, 0.4);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    z-index: 1000;
    transition: background-color 0.3s ease, box-shadow 0.3s ease;
    user-select: none;
    &:hover {
        background-color: #f5f5f5;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);

        ${GeminiOrb} {
        opacity: 1;
        }
        ${DefaultMicrophoneIcon} {
        opacity: 0;
        }
    }
    @media (max-width: 768px) {
        width: 60px;
        height: 60px;
        bottom: 50px;
        right: 30px;
    }
`;

const ChatWindowContainer = styled.div<ChatWindowContainerProps>`
    padding: 10px;
    position: fixed;
    bottom: 30px;
    right: 100px;
    width: 1000px;
    height: 350px;
    background-color: #ffffff;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    z-index: 999;

    transform-origin: bottom right;

    opacity: ${(props) => (props.isOpen ? 1 : 0)};
    visibility: ${(props) => (props.isOpen ? "visible" : "hidden")};
    pointer-events: ${(props) => (props.isOpen ? "auto" : "none")};

    transform: ${(props) =>
        props.isOpen
        ? "scale(1) translateY(0)"
        : "scale(0.1) translateY(20px)"};

    transition: all 0.3s ease-in-out;
    @media (max-width: 768px) {   
        width: 85%;
        right: 20px;
        bottom: 150px;
        height: 400px;
    }
`;


const MessageList = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ChatMessage = styled.div<MessageProps>`
  padding: 10px 15px;
  border-radius: 18px;
  max-width: 80%;
  word-wrap: break-word;
  font-size: 14px;
  line-height: 1.4;

  align-self: ${(props) => (props.role === "user" ? "flex-end" : "flex-start")};
  background-color: ${(props) =>
    props.role === "user" ? "#3498db" : "#e9ecef"};
  color: ${(props) => (props.role === "user" ? "#ffffff" : "#333333")};
`;

const InputArea = styled.form`
  display: flex;
  padding-top: 10px;
  border-top: 1px solid #e0e0e0;
  opacity: 1;
  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const ChatInput = styled.input`
  flex-grow: 1;
  border: 1px solid #ccc;
  border-radius: 20px;
  padding: 10px 15px;
  font-size: 14px;
  border: 1px solid #ddd;
  &:focus {
    outline: none;
    border-color: transparent;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const SubmitButton = styled.button`
    position: fixed;
    right: 20px;
    bottom: 17px;
    background: linear-gradient(45deg, #e0f3ffff, #8e44ad);
    border: none;
    color: white;
    width: 40px;
    height: 25px;
    border-radius: 100px;
    font-size: 14px;
    cursor: pointer;

    &:hover {
      background: linear-gradient(45deg, #e0f3ffff, #8e44ad);
    }

    &:disabled {
      background-color: #bdc3c7;
      cursor: not-allowed;
    }
    @media (max-width: 768px) {
      right: 27px;
      bottom: 27px;
    }
`;

const SendIcon = styled(PiPaperPlaneTilt)`
    color: #285353ff;
    width: 16px;
    height: 16px;
    pointer-events: none;
    position: relative;
    top: 2px;
    left: 10px;
`;


export const GeminiContainer: FC = () => {
    const [memories, setMemories] = useState<string>("");
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: `당신은 김현수가 만든 model이야. 너의 이름은 젤리야. 사용자의 모든 질문에 한국어로, 상냥한 말투로 답변해주세요. ${memories}`,
    });
    
    const chatRef = useRef<ChatSession>(model.startChat({ history: [] }));
    const [isAnimating, setIsAnimating] = useState<boolean>(false);
    const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
    const [currentMessage, setCurrentMessage] = useState<string>("");
    const [chatHistory, setChatHistory] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const messageListRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const { memories } = postData['data'];
      const formattedMemories = memories.map(({ date, location, message }, index) => (`${index + 1}. 날짜: ${date}, 장소: ${location}, 내용: ${message}\n`)).join("\n");
      const ragPrompt = `다음은 사용자 커플의 추억들입니다. 이 정보를 바탕으로 사용자의 질문에 답변해 주세요.\n${formattedMemories}`;
      setMemories(ragPrompt);
    }, []);


    useEffect(() => {
      if (memories) {
          
        const model = genAI.getGenerativeModel({
          model: "gemini-2.5-flash",
          systemInstruction: `당신은 김현수가 만든 model이야. 너의 이름은 쑤챔이야. 사용자의 모든 질문에 한국어로, 상냥한 말투로 답변해주세요. ${memories}`,
        });
          
        chatRef.current = model.startChat({ history: [] });
      }
    }, [memories]);

    useEffect(() => {
        if (messageListRef.current) {
        messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
        }
    }, [chatHistory]);

    const toggleChat = (): void => {
        setIsChatOpen((prev) => !prev);
        setIsAnimating(true);
    };
    const handleAnimationEnd = (): void => {
        setIsAnimating(false);
    };

    const handleSend = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!currentMessage.trim() || isLoading || !chatRef.current) return;

        const userMessageText = currentMessage;

        const userMessage: Message = { 
            role: "user", 
            text: userMessageText
        };

        setChatHistory((prev) => [...prev, userMessage]);
        setCurrentMessage("");
        setIsLoading(true);

        try {
          const result = await chatRef.current.sendMessage(userMessageText);
          const response = result.response;
          const aiMessage: Message = { role: "model", text: response.text() };
          setChatHistory((prev) => [...prev, aiMessage]);
        } catch (error) {
          console.error("Gemini API call failed:", error);
          const errorMessage: Message = {
            role: "model",
            text: "죄송합니다. 메시지 처리 중 오류가 발생했습니다.",
          };
          setChatHistory((prev) => [...prev, errorMessage]);
        } finally {
          setIsLoading(false);
        }
    };

    return (
        <>
        <GeminiButtonContainer
            onClick={toggleChat}
            isAnimating={isAnimating}
            onAnimationEnd={handleAnimationEnd}
        >
            <DefaultMicrophoneIcon />
            <GeminiOrb />
        </GeminiButtonContainer>

        <ChatWindowContainer isOpen={isChatOpen}>
            <MessageList ref={messageListRef}>
            {chatHistory.map((msg, index) => (
                <ChatMessage key={index} role={msg.role}>
                {msg.text}
                </ChatMessage>
            ))}
            {isLoading && (
                <ChatMessage role="model">
                생각 중...
                </ChatMessage>
            )}
            </MessageList>
            <InputArea onSubmit={handleSend}>
              <ChatInput
                  type="text"
                  value={currentMessage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => // 이벤트 타입 명시
                  setCurrentMessage(e.target.value)
                  }
                  placeholder="메시지를 입력하세요..."
                  disabled={isLoading}
              />
              <SubmitButton type="submit" disabled={isLoading || !currentMessage.trim()}>
                <SendIcon size={16} />
              </SubmitButton>
            </InputArea>
        </ChatWindowContainer>
        </>
    );
};
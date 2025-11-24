import { useNavigate } from "react-router-dom";
import styled from "@emotion/styled";
import { Header } from "@/widgets";
import { PAGE_URL, usePublicStore } from "@/shared";
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";
import Cookies from "js-cookie";

const USER_ID = import.meta.env.VITE_ID as string;
const USER_PW = import.meta.env.VITE_PASSWORD as string;

interface FormValues {
  id: string;
  pw: string;
}

const AuthPage: React.FC = () => {
  const publicStore = usePublicStore();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    const { id, pw } = data;
    if (id.toLowerCase() === USER_ID && pw.toLowerCase() === USER_PW) {
      publicStore.setPublic(false);
      Cookies.set("isLoggedIn", "true", { expires: 1 }); // 1일 유지
      Cookies.set("userId", id, { expires: 1 });
      navigate(PAGE_URL.HOME);
    } else {
      alert("아이디 또는 비밀번호가 잘못되었습니다.");
    }
  };

  return (
    <>
      <Header />
      <Container>
      {Cookies.get("isLoggedIn") ? (
            <Logout
              onClick={() => {
                publicStore.setPublic(true);
                Cookies.remove("isLoggedIn");
                Cookies.remove("userId");
                navigate(PAGE_URL.HOME);
              }}
            >
              로그아웃
            </Logout>
          ): (
            <>
              <MotionForm
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                onSubmit={handleSubmit(onSubmit)}
              >
                <Title>LOGIN</Title>
                <Input
                  type="text"
                  placeholder="아이디"
                  autoFocus
                  {...register("id", { required: "아이디를 입력해주세요." })}
                />
                {errors.id && <ErrorMsg>{errors.id.message}</ErrorMsg>}

                <PwWrapper>
                  <PwInput
                    type={showPw ? "text" : "password"}
                    placeholder="비밀번호"
                    {...register("pw", { required: "비밀번호를 입력해주세요." })}
                  />
                  <EyeButton
                    type="button"
                    onClick={() => setShowPw((prev) => !prev)}
                  >
                    {showPw ? <EyeOpen /> : <EyeClosed />}
                  </EyeButton>
                </PwWrapper>
                {errors.pw && <ErrorMsg>{errors.pw.message}</ErrorMsg>}

                <MotionButton
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  로그인
                </MotionButton>
              </MotionForm>
            </>
      )}
        
      </Container>
    </>
  );
};

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  box-shadow: 0 10px 12px rgba(0, 0, 0, 0.8);
  @media (max-width: 768px) {
    padding: 30px;
  }
`;


const Title = styled.h2`
  text-align: center;
  margin-bottom: 16px;
  color: #333;
  @media (max-width: 768px) {
    margin-top: 0px;
  }
`;

const Input = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 14px;
  &:focus {
    outline: none;
  }
`;

const PwWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;
const Logout = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: rgb(255, 185, 131);
  color:rgb(230, 230, 230);
  font-size: 15px;
  cursor: pointer;
  &:hover {
    background: rgb(255, 164, 95);
  }
  width: 180px;
  height: 50px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  margin-top: 20px;
  @media (max-width: 768px) {
    width: 80%;
    height: 40px;
    font-size: 1.4rem;
    padding: 8px;
  }
`;

const PwInput = styled.input`
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 14px;
    &:focus {
    outline: none;
  }
`;

const EyeButton = styled.button`
  position: absolute;
  display: flex;
  right: 8px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
`;

const MotionButton = styled(motion.button)`
  display: flex;
  justify-content: center;
  font-weight: bold;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: rgb(255, 185, 131);
  color: white;
  font-size: 15px;
  cursor: pointer;

  &:hover {
    background: rgb(255, 164, 95);
  }
`;

const EyeClosed = styled(FaEyeSlash)`
  font-size: 18px;
  color:rgb(177, 177, 177);
`;

const EyeOpen = styled(IoEyeSharp)`
  font-size: 18px;
  color: rgb(177, 177, 177);
`;

const ErrorMsg = styled.span`
  color: red;
  font-size: 12px;
  margin-left: 4px;
`;

const MotionForm = styled(motion.form)`
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;


export default AuthPage;

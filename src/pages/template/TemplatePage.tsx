import styled from "@emotion/styled";
import { Header } from "@/widgets";
import { Background } from "@/entities";
import { MainContainer } from "@/entities/screen/Container";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { IoIosClose } from "react-icons/io";

const StyledImage = styled.img`
    border-radius: 8px;
    max-width: 50%;
    height: auto;
    margin: 20px 0px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    @media (max-width: 768px) {
        max-width: 90%;
        margin: 10px 0;
    }
`;
const ImageGroup = styled.div`
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    gap: 12px;
    margin: 20px 0;
    overflow-x: auto;

    img {
        max-width: 240px;
        flex: 0 0 auto;
    }
    @media (max-width: 768px) {
        img {
            max-width: 50%;
            flex: 1 1 100%;
        }
    }
`;

const TemplatePage = () => {
    const { countryName, index } = useParams();
    const [content, setContent] = useState("");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleImageClick = (src: string) => {
        setSelectedImage(src);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };


    useEffect(() => {
        if (countryName && index) {
            fetch(`/db/${countryName}/${index}.md`)
                .then((res) => res.text())
                .then(setContent)
                .catch(console.error);
        } else if (index) {
            fetch(`/db/anniversary/${index}.md`)
                .then((res) => res.text())
                .then(setContent)
                .catch(console.error);
        }
    }, [countryName, index]);

    return (
        <MainContainer>
            <Header />
            <Background />
            <MdContainer>
                <MdSubContainer>
                    <ReactMarkdown
                        rehypePlugins={[rehypeRaw, rehypeKatex]}
                        remarkPlugins={[remarkGfm, remarkMath]}
                        components={{
                            img: ({ node, ...props }) => (
                                <StyledImage {...props} onClick={() => handleImageClick(props.src ?? "")} />
                            ),
                            div: ({ node, ...props }) => {
                                if (props.className === "images") {
                                    return <ImageGroup {...props} />;
                                }
                                return <div {...props} />;
                            }
                        }}
                    >
                        {content}
                    </ReactMarkdown>
                </MdSubContainer>
            </MdContainer>
            {selectedImage && (
                <ImageModal onClick={closeModal}>
                    <ModalImage src={selectedImage} />
                    <CloseButton />
                </ImageModal>
            )}
        </MainContainer>
    );
}


export default TemplatePage;


const MdContainer = styled.div`
    display: flex;
    align-items: center;
    margin-top: 80px;
    justify-content: center;
    @media (max-width: 768px) {
        width: 100vw;
        margin-top: 60px;
    }
`;

const MdSubContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    font-size: 1rem;
    width: 70vw;
    text-align: center;
    font-family: 'Gowun Dodum', 'Noto Sans KR', sans-serif !important;
    * {
        font-family: 'Gowun Dodum', 'Noto Sans KR', sans-serif !important;
    }

    div, p, span, strong, em, br {
        font-family: 'Gowun Dodum', 'Noto Sans KR', sans-serif !important;
    }

    @media (max-width: 768px) {
        width: 90vw;
        font-size: 0.8rem;
    }
`;

const ImageModal = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    z-index: 1000;
    cursor: pointer;
`;

const ModalImage = styled.img`
    max-width: 90%;
    max-height: 90%;
    border-radius: 8px;
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
`;

const CloseButton = styled(IoIosClose)`
    position: absolute;
    top: 10px;
    right: 10px;
    color: white;
    font-size: 2.6rem;
    cursor: pointer;
    z-index: 1100;
    &:hover {
        color:rgb(185, 185, 185);
    }
`;
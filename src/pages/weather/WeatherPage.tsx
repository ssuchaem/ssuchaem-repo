import { useEffect, useMemo, useState } from "react";
import styled from "@emotion/styled";
import { Header } from "@/widgets";
import { motion } from "framer-motion";

type NcstItem = {
  baseDate: string; // YYYYMMDD
  baseTime: string; // HHMM
  category: "PTY" | "REH" | "RN1" | "T1H" | "UUU" | "VVV" | "VEC" | "WSD";
  nx: number;
  ny: number;
  obsrValue: string; // 값은 문자열로 옴
};

type NcstResponse = {
  response: {
    header: { resultCode: string; resultMsg: string };
    body?: {
      dataType: "JSON";
      pageNo: number;
      numOfRows: number;
      totalCount: number;
      items: { item: NcstItem[] };
    };
  };
};

/** PTY 코드 → 한글 설명 */
const PTY_MAP: Record<string, string> = {
  "0": "강수 없음",
  "1": "비",
  "2": "비/눈",
  "3": "눈",
  "5": "빗방울",
  "6": "빗방울/눈날림",
  "7": "눈날림",
};

/** 한국시간(KST, UTC+9) 기준 baseDate/baseTime 계산: 정각 기준 1시간 전 */
function getKSTBaseDateTimeForNcst() {
  const nowUTC = new Date();
  const kst = new Date(nowUTC.getTime() + 9 * 60 * 60 * 1000);

  // YYYYMMDD
  const baseDate = kst.toISOString().slice(0, 10).replace(/-/g, "");

  // 1시간 전 정각
  let hour = kst.getUTCHours() - 1;
  if (hour < 0) hour = 23;
  const baseTime = hour.toString().padStart(2, "0") + "00";

  return { baseDate, baseTime };
}

const WeatherPage = () => {
    const [data, setData] = useState<Record<string, NcstItem | undefined>>({});
    const [meta, setMeta] = useState<{ baseDate: string; baseTime: string }>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>();
  
    const { baseDate, baseTime } = useMemo(getKSTBaseDateTimeForNcst, []);
  
    useEffect(() => {
        const serviceKey = import.meta.env.VITE_WEATHER_SERVICE_KEY as string;
        if (!serviceKey) {
            setError("환경변수 VITE_WEATHER_SERVICE_KEY가 설정되어 있지 않습니다.");
            setLoading(false);
            return;
        }
    
        const fetchWeather = async () => {
        try {
            const url =
                `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?` +
                `serviceKey=${serviceKey}&` +
                `pageNo=1&numOfRows=1000&dataType=JSON&` +
                `base_date=${baseDate}&base_time=${baseTime}&nx=55&ny=127`;
    
            const res = await fetch(url);
            const text = await res.text();
            const json: NcstResponse = JSON.parse(text);
    
            const body = json.response.body;
            if (!body) {
                throw new Error(json.response.header?.resultMsg || "API 응답 body 없음");
            }
    
            const items = body.items.item;
            const wanted = ["PTY", "REH", "RN1", "T1H"] as const;
            const mapped: Record<string, NcstItem | undefined> = {};
            for (const cat of wanted) {
                mapped[cat] = items.find((it) => it.category === cat);
            }
    
            setData(mapped);
            setMeta({
                baseDate: mapped.T1H?.baseDate || baseDate,
                baseTime: mapped.T1H?.baseTime || baseTime,
            });
            setLoading(false);
        } catch (e) {
            setError((e as Error).message);
            setLoading(false);
        }
      };
  
      fetchWeather();
    }, [baseDate, baseTime]);
  
    if (loading)
        return (
            <Container>
                <Header />
                <LoadingContainer>
                    <Title>단기 기상</Title>
                    <Sub>불러오는 중…</Sub>
                    <LoadingSpinner />
                </LoadingContainer>
            </Container>
        );
  
    if (error)
        return (
            <Container>
            <Title>초단기 실황</Title>
            <ErrorBox>에러: {error}</ErrorBox>
            </Container>
        );
  
    const PTY = data["PTY"]?.obsrValue ?? "-";
    const REH = data["REH"]?.obsrValue ?? "-";
    const RN1 = data["RN1"]?.obsrValue ?? "-";
    const T1H = data["T1H"]?.obsrValue ?? "-";
  
    const ptyText = PTY_MAP[PTY] ?? `코드 ${PTY}`;
  
    return (
      <Container>
        <Header />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
            <SubContainer>
                <Title>단기 날씨</Title>
                {meta && (
                <Sub>
                    기준: {meta.baseDate.slice(0, 4)}-{meta.baseDate.slice(4, 6)}-{meta.baseDate.slice(6, 8)}{" "}
                    {meta.baseTime.slice(0, 2)}:{meta.baseTime.slice(2, 4)} (KST)
                </Sub>
                )}
    
                <Grid>
                {[
                    { label: "강수형태", value: ptyText, hint: `PTY: ${PTY}` },
                    { label: "습도", value: REH !== "-" ? `${REH} %` : "-", hint: "REH" },
                    { label: "1시간 강수량", value: RN1 !== "-" ? `${RN1} mm` : "-", hint: "RN1" },
                    { label: "기온", value: T1H !== "-" ? `${T1H} ℃` : "-", hint: "T1H" },
                ].map((item, i) => (
                    <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * i, duration: 0.3 }}
                    >
                    <Card whileHover={{ y: -4, scale: 1.02 }}>
                        <Label>{item.label}</Label>
                        <Value>{item.value}</Value>
                        <CodeHint>({item.hint})</CodeHint>
                    </Card>
                    </motion.div>
                ))}
                </Grid>
            </SubContainer>
        </motion.div>
      </Container>
    );
};
  
export default WeatherPage;


const Container = styled.div`
    width: 100vw;
    display: flex;
    flex-direction: column;
`;
  
const SubContainer = styled.div`
    display: flex;
    flex-direction: column; 
    align-items: center;
    justify-content: center;
    margin-top: 80px;
    width: 100%;
`;
  
const Title = styled.h2`
    font-size: 20px;
    font-weight: 700;
    margin: 0 0 4px;
`;
  
const Sub = styled.div`
    font-size: 13px;
    opacity: 0.8;
    margin-bottom: 16px;
`;
  
const ErrorBox = styled.div`
    color: #b00020;
    background: rgba(176, 0, 32, 0.08);
    border: 1px solid rgba(176, 0, 32, 0.2);
    padding: 12px;
    border-radius: 12px;
`;
  
const Grid = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 80%;
`;
  
const Card = styled(motion.div)`
    border-radius: 16px;
    padding: 16px;
    background: #ffffff;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
    border: 1px solid rgba(0, 0, 0, 0.06);
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: all 0.2s ease;
`;
  
const Label = styled.div`
    font-size: 12px;
    opacity: 0.7;
`;
  
const Value = styled.div`
    font-size: 22px;
    font-weight: 700;
`;
  
const CodeHint = styled.div`
    font-size: 11px;
    opacity: 0.6;
`;

  
const LoadingSpinner = styled.div`
    margin-top: 20px;
    border: 4px solid #eee;
    border-top: 4px solid #3f51b5;
    border-radius: 50%;
    width: 28px;
    height: 28px;
    animation: spin 1s linear infinite;
  
    @keyframes spin {
      100% {
        transform: rotate(360deg);
      }
    }
`;

const LoadingContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: calc(100vh - 80px);
`;
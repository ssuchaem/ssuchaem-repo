import { Header } from "@/widgets";
import { useNavigate } from "react-router-dom";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import { ToggleSwitch } from "@/entities/container/Button";
import { countryData } from "@/assets/data/countries";
import { usePublicStore } from "@/shared";

const TravelPage = () => {
    const publicStore = usePublicStore();
    // const highlightedCountries = new Set(Object.keys(countryData));
    const filteredCountryData = Object.entries(countryData).filter(([_, country]) => {
        if (publicStore.getPublic()) {
          // 공개 모드일 경우, memories 중 public: true가 하나라도 있으면 포함
          return country.memories.some((memory) => memory.public);
        } else {
          // 일반 모드일 경우, 모든 국가 포함
          return true;
        }
    });
    
    // Set으로 국가 이름만 추출
    const highlightedCountries = new Set(
      filteredCountryData.map(([countryKey]) => countryKey)
    );
    const navigate = useNavigate();
    const [isNational, setIsNational] = useState(false);
    const [geoData, setGeoData] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [zoomLevel, setZoomLevel] = useState(1);

    const handleZoomIn = () => setZoomLevel((z) => Math.min(z * 1.5, 8));
    const handleZoomOut = () => setZoomLevel((z) => Math.max(z / 1.5, 0.7));

    const handleCountryClick = (countryName?: string) => {
        if (!countryName) return;
      
        switch (countryName) {
          case "South Korea":
            if (isNational) {
              setIsNational(false);
            } else {
              navigate("/country/korea");
            }
            break;
      
            default: {
                if (highlightedCountries.has(countryName)) {
                    navigate(`/country/${countryName}`);
                } else {
                    alert(`${countryName}는 아직 안 간 곳이야!`);
                }
            }
        }
      };
    const loadGeoJSON = async (isNationalMode: boolean) => {
        setLoading(true);
        try {
          const url = isNationalMode
            ? "/countries-110m.json"
            : "/skorea-provinces-geo.json";
          const res = await fetch(url);
          const data = await res.json();
          setGeoData(data);
        } catch (err) {
          console.error("GeoJSON 로딩 실패:", err);
          setGeoData(null);
        }
        setLoading(false);
    };

    useEffect(() => {
        loadGeoJSON(isNational);
    }, [isNational]);
    
    

    return (
        <>
            <Header />
            <MainContainer>
                <MapContainer>
                {loading ? (
                    <Loading>
                        <ClipLoader color="white" size={15} speedMultiplier={1} />
                    </Loading>
                ) : (
                    <ComposableMap
                    projection="geoMercator"
                    projectionConfig={
                        isNational
                        ? {}
                        : {
                            scale: 4000,
                            center: [127.5, 36.5],
                            }
                    }
                    width={800}
                    height={500}
                    >
                    <ZoomableGroup
                        zoom={zoomLevel}
                        center={isNational ? undefined : [127.5, 36.5]}
                    >
                        <Geographies geography={geoData}>
                            {({ geographies }) =>
                            geographies.map((geo) => {
                                const countryName = geo.properties?.name;
                                const isHighlighted = highlightedCountries.has(countryName);
                                return (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    onClick={() => handleCountryClick(countryName)}
                                    style={{
                                    default: {
                                        fill: isHighlighted ? "rgb(39, 140, 255)" : "#D6D6DA",
                                        outline: "none",
                                        stroke: "#FFF",
                                        strokeWidth: 0.5,
                                    },
                                    hover: {
                                        fill: "#FF5722",
                                        outline: "none",
                                    },
                                    pressed: {
                                        fill: "#E64A19",
                                        outline: "none",
                                    },
                                    }}
                                />
                                );
                            })
                            }
                        </Geographies>
                    </ZoomableGroup>
                    </ComposableMap>
                )}
                <ZoomButtonWrapper>
                    <ZoomButton onClick={handleZoomIn}>+</ZoomButton>
                    <ZoomButton onClick={handleZoomOut}>−</ZoomButton>
                </ZoomButtonWrapper>
                <ButtonListContainer>
                    <ToggleSwitch isOn={isNational} onToggle={() => setIsNational(!isNational)} />
                </ButtonListContainer>
                </MapContainer>
            </MainContainer>
        </>
    );
};

const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: auto;
    margin-top: 130px;
    justify-content: center;
    align-items: center;
    @media (max-width: 768px) {
        margin-top: 120px;
    }
`;

const MapContainer = styled.div`
    width: 60%;
    position: relative;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f0f0f0;
    border-radius: 10px;
    padding: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    @media (max-width: 768px) {
        width: 90%;
        padding: 5px;
    }
`;
const ButtonListContainer = styled.div`
    display: flex;
    flex-direction: row;
    position: absolute;
    bottom: -60px;
    left: 36%;
    margin-top: 20px;
    gap: 100px;
    cursor: pointer;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 5px;
        bottom: -50px;
    }
`;

const Loading = styled.div`
    top: 0px;
    left: 0px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 500px;
    font-size: 20px;
    font-weight: bold;
    z-index: 40;
    background-color: rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    @media (max-width: 768px) {
        height: 240px;
    }
`;

const ZoomButtonWrapper = styled.div`
    position: absolute;
    bottom: 20px;
    right: 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 7px;
    z-index: 10;
    @media (max-width: 768px) {
        bottom: 10px;
        right: 10px;
    }
`;

const ZoomButton = styled.button`
    width: 40px;
    height: 40px;
    font-size: 1rem;
    font-weight: bold;
    background-color: #ffffff;
    color: #333;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 9px;
    cursor: pointer;
    transition: background 0.3s;

    display: flex;
    justify-content: center;
    align-items: center;

    &:hover {
        background-color: #f0f0f0;
    }
    @media (max-width: 768px) {
        width: 30px;
        height: 30px;
        font-size: 1.2rem;
    }
`;



export default TravelPage;

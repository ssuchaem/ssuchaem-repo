import { useParams } from "react-router-dom";
import CountryPage from "./CountryPage";
import { Header } from "@/widgets";
import { countryData } from "@/assets/data/countries";

const CountryRouter = () => {
  const { country } = useParams<{ country: string }>();

  if (!country) return <p>국가 정보가 없습니다.</p>;

  const { countryName, flag, memories } = countryData[country];

  return (
    <>
      <Header />
      <CountryPage memories={memories} countryName={countryName} flag={flag} />
    </>
  );
};

export default CountryRouter;

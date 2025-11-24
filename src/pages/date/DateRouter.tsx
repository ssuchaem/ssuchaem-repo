import DatePage from "./DatePage";
import { Header } from "@/widgets";
import { postData } from "@/assets/data/date";

const DateRouter = () => {

  const { memories } = postData['data'];

  return (
    <>
      <Header />
      <DatePage posts={memories} />
    </>
  );
};

export default DateRouter;

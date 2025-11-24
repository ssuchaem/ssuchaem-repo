import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import styled from "@emotion/styled";
import { Header } from "@/widgets";
import { calendarData } from "@/assets/data/calendar";
import { useNavigate } from "react-router-dom";
import { usePublicStore } from "@/shared";

const CalendarPage = () => {
  const navigate = useNavigate();
  const publicStore = usePublicStore();

  const data = calendarData.filter(event => {
    return publicStore.getPublic() ? event.public : true;
  });
  
  return (
    <>
      <Header />
      <MainContainer>
        <CalendarCard>
          <ColorMainContainer>
            <ColorContainer>
              <Color color={"#38bdf8"}/>
              우리 계획
            </ColorContainer>
            <ColorContainer>
              <Color color={"rgb(143, 255, 103)"}/>
              현수 계획
            </ColorContainer>
            <ColorContainer>
              <Color color={"rgb(255, 112, 229)"}/>
              채민 계획
            </ColorContainer>
          </ColorMainContainer>
          <FullCalendar
            plugins={[dayGridPlugin]}
            initialView="dayGridMonth"
            events={data}
            height="auto"
            //클릭시 페이지 이동
            eventClick={(data) => {
              if (data.event.url) {
                navigate(data.event.url);
              }
            }}
          />
        </CalendarCard>
      </MainContainer>
    </>
  );
};

export default CalendarPage;


const MainContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 200px;
    position: relative;
    height: calc(100vh - 200px);
    @media (max-width: 768px) {
      margin-top: 150px;
    }
`;

const CalendarCard = styled.div`
  width: 90%;
  max-width: 1000px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  padding: 32px;
  position: relative;
  font-family: 'Segoe UI', sans-serif;

  .fc {
    font-size: 16px;
    color: #333;
  }

  .fc-toolbar-title {
    font-size: 1.5rem;
    color: #333;
    font-weight: bold;
  }
  .fc-daygrid-day-number {
    color: #1f2937;
  }

  .fc-button {
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 20px;
    padding: 4px 12px;
    margin: 0 4px;
  }

  .fc-button:hover {
    background-color: #2563eb;
  }
  
  .fc-col-header-cell-cushion {
    font-weight: bold;
    color: #1f2937;
  }

  .fc-event {
    background-color: #38bdf8;
    border: none;
    border-radius: 6px;
    padding: 2px 4px;
    font-weight: bold;
  }

  .fc-day-today {
    background-color: #fef3c7 !important;
  }
  
  @media (max-width: 768px) {
    padding: 16px;
    .fc {
      font-size: 14px;
    }
  }
`;

const Color = styled.div<{ color: string }>`
  width: 80px;
  height: 24px;
  background-color: ${(props) => props.color};
  display: flex;
  border-radius: 8px;
  @media (max-width: 768px) {
    width: 50px;
    height: 15px;
  }
`;

const ColorContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  right: 20px;
  font-size: 1rem;
  gap: 8px;
  font-weight: bold;
  @media (max-width: 768px) {
    font-size: 0.8rem;
    gap: 4px;
  }
`;

const ColorMainContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  top: -100px;
  right: 50px;
  gap: 10px;
  @media (max-width: 768px) {
    top: -80px;
    right: 20px;
    gap: 5px;
  }
`;
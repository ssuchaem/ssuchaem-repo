import { lazy, Suspense } from 'react';
import {
    BrowserRouter as RootRouter,
    Route,
    Routes,
} from 'react-router-dom';
import { Loading } from "@/entities";
import AppStyles from "./AppStyles";

import { PAGE_URL } from "@/shared";
import ScrollToTop from '@/entities/screen/ScrollToTop';

const Home = lazy(() => import("@/pages/home/HomePage"));
const Travel = lazy(() => import("@/pages/travel/TravelPage"));
const Anniversary = lazy(() => import("@/pages/anniversary/AnniversaryPage"));
const CountryRouter = lazy(() => import("@/pages/country/CountryRouter"));
const Template = lazy(() => import("@/pages/template/TemplatePage"));
const Calendar = lazy(() => import("@/pages/calendar/CalendarPage"));
const Auth = lazy(() => import("@/pages/auth/AuthPage"));
const Weather = lazy(() => import("@/pages/weather/WeatherPage"));
const Dday = lazy(() => import("@/pages/dday/DdayPage"));
const DateRouter = lazy(() => import("@/pages/date/DateRouter"));
const DateTemplate = lazy(() => import("@/pages/date/DateTemplatePage"));

const PageRouter = () => {
    return (
        <Suspense fallback={<Loading />}>
            <RootRouter>
                <ScrollToTop />
                <AppStyles />
                <Routes>
                    <Route path={PAGE_URL.HOME} element={<Home />} />
                    <Route path={PAGE_URL.TRAVEL} element={<Travel />} />
                    <Route path={PAGE_URL.ANNIVERSARY} element={<Anniversary />} />
                    <Route path={PAGE_URL.COUNTRY} element={<CountryRouter />} />
                    <Route path={PAGE_URL.MEMORY} element={<Template />} />
                    <Route path={PAGE_URL.CALENDAR} element={<Calendar />} />
                    <Route path={PAGE_URL.ANNIVERSARY_DETAIL} element={<Template />} />
                    <Route path={PAGE_URL.AUTH} element={<Auth />} />
                    <Route path={PAGE_URL.WEATHER} element={<Weather />} />
                    <Route path={PAGE_URL.DDAY} element={<Dday />} />
                    <Route path={PAGE_URL.DATE} element={<DateRouter />} />
                    <Route path={PAGE_URL.POST} element={<DateTemplate />} />
                </Routes>
            </RootRouter>
        </Suspense>
    )
}

export default PageRouter;
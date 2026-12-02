import { BrowserRouter, Route, Routes } from 'react-router'

import SiteLayout from '../shared/layouts/SiteLayout'

import HomePage from '../features/home/HomePage'
import SecretBoardPage from '../features/secretboard/SecretBoardPage'
import ContributionPage from '../features/contribution/ContributionPage'
import CalendarPage from "../features/calendar/CalendarPage.tsx";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <SiteLayout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/secretboard" element={<SecretBoardPage />} />
                    <Route path="/calendar" element={<CalendarPage />} />
                    <Route path="/contribution" element={<ContributionPage />} />
                </Routes>
            </SiteLayout>
        </BrowserRouter>
    )
}
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DisclaimerBanner from "./components/DisclaimerBanner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import TestCatalogPage from "./pages/TestCatalogPage";
import TestDetailPage from "./pages/TestDetailPage";
import CategoryPage from "./pages/CategoryPage";
import TestComparePage from "./pages/TestComparePage";
import PanelBuilderPage from "./pages/PanelBuilderPage";
import ReportUploadPage from "./pages/ReportUploadPage";
import ReportAnalysisPage from "./pages/ReportAnalysisPage";
import TrendDashboardPage from "./pages/TrendDashboardPage";
import SourcesPage from "./pages/SourcesPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import HisDashboardPage from "./pages/HisDashboardPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DoctorCopilotPage from "./pages/DoctorCopilotPage";
import PatientTimelinePage from "./pages/PatientTimelinePage";
import LabOrderPage from "./pages/LabOrderPage";
import PatientPortalPage from "./pages/PatientPortalPage";
import AppointmentQueuePage from "./pages/AppointmentQueuePage";
import NurseStationPage from "./pages/NurseStationPage";
import BedBoardPage from "./pages/BedBoardPage";
import EmergencyPage from "./pages/EmergencyPage";
import ConsentPage from "./pages/ConsentPage";
import SecurityPage from "./pages/SecurityPage";
import AiChatAssistant from "./components/AiChatAssistant";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#0b1329] text-slate-100 selection:bg-sky-500 selection:text-white">
        <DisclaimerBanner />
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tests" element={<TestCatalogPage />} />
            <Route path="/tests/:slug" element={<TestDetailPage />} />
            <Route path="/categories" element={<CategoryPage />} />
            <Route path="/categories/:slug" element={<CategoryPage />} />
            <Route path="/compare" element={<TestComparePage />} />
            <Route path="/panels" element={<PanelBuilderPage />} />
            <Route path="/panels/:slug" element={<PanelBuilderPage />} />
            <Route path="/upload" element={<ReportUploadPage />} />
            <Route path="/reports/:id" element={<ReportAnalysisPage />} />
            <Route path="/reports/:id/trends" element={<TrendDashboardPage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="/his" element={<HisDashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/copilot" element={<DoctorCopilotPage />} />
            <Route path="/timeline" element={<PatientTimelinePage />} />
            <Route path="/lab-orders" element={<LabOrderPage />} />
            <Route path="/patient-portal" element={<PatientPortalPage />} />
            <Route path="/appointments" element={<AppointmentQueuePage />} />
            <Route path="/nurse" element={<NurseStationPage />} />
            <Route path="/beds" element={<BedBoardPage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/consent" element={<ConsentPage />} />
            <Route path="/security" element={<SecurityPage />} />
          </Routes>
        </main>
        <Footer />
        <AiChatAssistant />
      </div>
    </BrowserRouter>
  );
}

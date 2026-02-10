import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { TopNavbar } from "@/app/components/TopNavbar";
import { SideMenu } from "@/app/components/SideMenu";
import { WorkbenchPage } from "@/app/components/WorkbenchPage";
import { DrawingSearchPage } from "@/app/components/DrawingSearchPage";
import { PerformanceExportPage } from "@/app/components/PerformanceExportPage";
import { IssuesPage } from "@/app/components/pages/IssuesPage";
import { AIAssistantPage } from "@/app/components/AIAssistantPage";
import { ProjectManagementPage } from "@/app/components/ProjectManagementPage";
import { ProjectDetailPage } from "@/app/components/ProjectDetailPage";
import { SearchHint } from "@/app/components/SearchHint";

function Layout() {
  return (
    <div className="h-screen flex flex-col bg-[#F5F7FA]">
      <TopNavbar />
      <div className="flex flex-1 overflow-hidden">
        <SideMenu />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      
      {/* Search Hint */}
      <SearchHint />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<WorkbenchPage />} />
          <Route path="projects" element={<ProjectManagementPage />} />
          <Route path="projects/:id" element={<ProjectDetailPage />} />
          <Route path="drawings" element={<DrawingSearchPage />} />
          <Route path="export" element={<PerformanceExportPage />} />
          <Route path="issues" element={<IssuesPage />} />
          <Route path="ai" element={<AIAssistantPage />} />
          {/* Catch all - redirect to workbench */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

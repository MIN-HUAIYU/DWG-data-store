import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Plus, Download, RefreshCw, Search, TrendingUp, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { ProjectCard } from "@/app/components/ProjectCard";
import { ProjectCreateDialog } from "@/app/components/ProjectCreateDialog";
import { SearchDialog } from "@/app/components/SearchDialog";
import { mockProjects, mockIssues } from "@/app/data/mockData";
import { useNavigate } from "react-router-dom";

export function WorkbenchPage() {
  const navigate = useNavigate();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [localSearchValue, setLocalSearchValue] = useState("");

  // Statistics Calculation
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);

  const todayProjectsCount = mockProjects.filter(p => {
    const pDate = new Date(p.createdTime);
    return pDate.toDateString() === today.toDateString();
  }).length;

  const weekProjectsCount = mockProjects.filter(p => {
    const pDate = new Date(p.createdTime);
    return pDate >= sevenDaysAgo;
  }).length;

  const pendingIssuesCount = mockIssues.filter(i => i.status === "待处理").length;
  const urgentIssuesCount = mockIssues.filter(i => i.status === "待处理" && i.severity === "紧急").length;

  return (
    <div className="p-6 bg-gradient-to-br from-[#F5F7FA] via-[#F8F9FB] to-[#F5F7FA]">
      {/* Content Header with gradient background */}
      <div className="bg-white rounded-2xl p-6 mb-6 relative overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#1890FF]/5 to-transparent rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="relative">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="font-bold text-[#1A1A1A] mb-2" style={{ fontSize: '24px' }}>
                工作台
              </h1>
              <p className="text-[#666666]" style={{ fontSize: '14px' }}>
                欢迎回来！今天是 {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                className="bg-gradient-to-r from-[#1E3A5F] to-[#2A5080] hover:from-[#2A4A6F] hover:to-[#365890] text-white h-10 px-5 rounded-lg shadow-lg shadow-[#1E3A5F]/20 transition-all duration-200 hover:shadow-xl hover:shadow-[#1E3A5F]/30"
                onClick={() => setCreateDialogOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                新建项目
              </Button>
              <Button variant="outline" className="h-10 px-4 rounded-lg border-[#E8E8E8] hover:bg-[#F5F7FA] hover:border-[#1890FF]/30 transition-all">
                <Download className="w-4 h-4 mr-2" />
                导出
              </Button>
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-lg border-[#E8E8E8] hover:bg-[#F5F7FA] hover:border-[#1890FF]/30 transition-all">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Search bar with improved styling */}
          <div className="relative w-80">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#999999] w-4 h-4 pointer-events-none" />
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full h-11 pl-11 pr-4 border border-[#E8E8E8] rounded-xl bg-[#F8F9FB] hover:bg-white focus:bg-white transition-colors text-left text-[#999999]"
              style={{ fontSize: '14px' }}
            >
              搜索项目名称、客户名称...
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-white to-[#F8F9FB] rounded-xl p-5 border border-[#E8E8E8]/50 hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center shadow-lg shadow-[#1890FF]/20">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>项目总数</div>
          <div className="text-[#1A1A1A] font-bold mb-2" style={{ fontSize: '28px' }}>{mockProjects.length}</div>
          <div className="text-[#52C41A] flex items-center gap-1" style={{ fontSize: '12px' }}>
            <span>环比上月</span>
            <span className="font-semibold">+12%</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-[#F8F9FB] rounded-xl p-5 border border-[#E8E8E8]/50 hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#52C41A] to-[#73D13D] flex items-center justify-center shadow-lg shadow-[#52C41A]/20">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>今日新增</div>
          <div className="text-[#1A1A1A] font-bold mb-2" style={{ fontSize: '28px' }}>{todayProjectsCount}</div>
          <div className="text-[#666666]" style={{ fontSize: '12px' }}>
            本周共新增 <span className="font-semibold text-[#1A1A1A]">{weekProjectsCount}</span> 个
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-[#F8F9FB] rounded-xl p-5 border border-[#E8E8E8]/50 hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FA8C16] to-[#FFA940] flex items-center justify-center shadow-lg shadow-[#FA8C16]/20">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>待处理问题</div>
          <div className="text-[#1A1A1A] font-bold mb-2" style={{ fontSize: '28px' }}>{pendingIssuesCount}</div>
          <div className="text-[#FA8C16] flex items-center gap-1" style={{ fontSize: '12px' }}>
            <span className="font-semibold">{urgentIssuesCount}</span>
            <span>个紧急</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-[#F8F9FB] rounded-xl p-5 border border-[#E8E8E8]/50 hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#722ED1] to-[#9254DE] flex items-center justify-center shadow-lg shadow-[#722ED1]/20">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>进行中项目</div>
          <div className="text-[#1A1A1A] font-bold mb-2" style={{ fontSize: '28px' }}>
            {mockProjects.filter(p => !p.isCompleted).length}
          </div>
          <div className="text-[#666666]" style={{ fontSize: '12px' }}>
            平均进度 <span className="font-semibold text-[#1A1A1A]">68%</span>
          </div>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-3 gap-5">
        {mockProjects.map((project) => (
          <ProjectCard
            key={project.id}
            projectName={project.projectName}
            customerName={project.customerName}
            productNumber={project.productNumber}
            equipmentType={project.equipmentType}
            isCompleted={project.isCompleted}
            manufacturingIssues={project.manufacturingIssues}
            fieldIssues={project.fieldIssues}
            createdTime={project.createdTime}
            onView={() => navigate(`/projects/${project.id}`)}
          />
        ))}
      </div>

      {/* Bottom Statistics with improved styling */}
      <div className="mt-6 flex items-center justify-between bg-white rounded-xl p-4" style={{ boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)' }}>
        <div className="flex items-center gap-6 text-[#666666]" style={{ fontSize: '14px' }}>
          <span>项目总数: <span className="font-semibold text-[#1A1A1A]">{mockProjects.length}</span></span>
          <div className="w-px h-4 bg-[#E8E8E8]" />
          <span>今日新增: <span className="font-semibold text-[#52C41A]">{todayProjectsCount}</span></span>
          <div className="w-px h-4 bg-[#E8E8E8]" />
          <span>待处理问题: <span className="font-semibold text-[#FA8C16]">{pendingIssuesCount}</span></span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-[#E8E8E8] hover:bg-[#F5F7FA] rounded-lg">
            上一页
          </Button>
          <span className="px-3 py-1 text-[#666666]" style={{ fontSize: '14px' }}>1 / 1</span>
          <Button variant="outline" size="sm" className="border-[#E8E8E8] hover:bg-[#F5F7FA] rounded-lg">
            下一页
          </Button>
        </div>
      </div>

      {/* Project Create Dialog */}
      <ProjectCreateDialog open={createDialogOpen} onOpenChange={setCreateDialogOpen} />
      
      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
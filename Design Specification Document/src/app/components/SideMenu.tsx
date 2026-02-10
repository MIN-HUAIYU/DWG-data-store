import { Home, Folder, Search, FileSpreadsheet, AlertTriangle, Bot, Sparkles } from "lucide-react";
import { cn } from "./ui/utils";
import { useNavigate, useLocation } from "react-router-dom";

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: string | number;
  onClick?: () => void;
}

function MenuItem({ icon, label, active, badge, onClick }: MenuItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group overflow-hidden",
        active
          ? "bg-gradient-to-r from-[#E6F7FF] to-[#D6EFFF] text-[#1890FF] shadow-md shadow-[#1890FF]/10"
          : "text-[#666666] hover:bg-gradient-to-r hover:from-[#F5F7FA] hover:to-white"
      )}
    >
      {/* Active indicator */}
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-[#1890FF] to-[#40A9FF] rounded-r-full" />
      )}
      
      {/* Hover effect */}
      {!active && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#1890FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      )}

      <span className={cn(
        "w-5 h-5 flex items-center justify-center relative z-10 transition-transform group-hover:scale-110",
        active && "drop-shadow-sm"
      )}>
        {icon}
      </span>
      <span className={cn(
        "flex-1 relative z-10 text-left font-medium transition-all",
        active ? "font-semibold" : "font-normal"
      )} style={{ fontSize: '14px' }}>
        {label}
      </span>
      
      {badge && (
        <span className={cn(
          "relative z-10 px-2 py-0.5 rounded-full text-[10px] font-semibold",
          active 
            ? "bg-[#1890FF] text-white shadow-sm" 
            : "bg-[#FF4D4F] text-white"
        )}>
          {badge}
        </span>
      )}

      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
      </div>
    </button>
  );
}

export function SideMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === "/" && currentPath === "/") return true;
    if (path !== "/" && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="w-60 h-[calc(100vh-64px)] bg-gradient-to-b from-white to-[#FAFBFC] flex flex-col border-r border-[#E8E8E8]/50 shadow-sm">
      {/* Menu items */}
      <div className="flex-1 p-4 space-y-1.5">
        <div className="mb-3 px-2">
          <div className="text-[#999999] font-medium mb-1" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
            主要功能
          </div>
          <div className="h-px bg-gradient-to-r from-[#E8E8E8] to-transparent" />
        </div>

        <MenuItem 
          icon={<Home className="w-5 h-5" />} 
          label="工作台" 
          active={isActive("/")}
          onClick={() => navigate("/")}
        />
        <MenuItem 
          icon={<Folder className="w-5 h-5" />} 
          label="项目管理"
          active={isActive("/projects")}
          onClick={() => navigate("/projects")}
        />
        <MenuItem 
          icon={<Search className="w-5 h-5" />} 
          label="图纸检索"
          active={isActive("/drawings")}
          onClick={() => navigate("/drawings")}
        />
        <MenuItem 
          icon={<FileSpreadsheet className="w-5 h-5" />} 
          label="业绩导出"
          active={isActive("/export")}
          onClick={() => navigate("/export")}
        />

        <div className="my-3 px-2">
          <div className="text-[#999999] font-medium mb-1" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
            质量与智能
          </div>
          <div className="h-px bg-gradient-to-r from-[#E8E8E8] to-transparent" />
        </div>

        <MenuItem 
          icon={<AlertTriangle className="w-5 h-5" />} 
          label="问题追踪"
          badge={10}
          active={isActive("/issues")}
          onClick={() => navigate("/issues")}
        />
        <MenuItem 
          icon={<Bot className="w-5 h-5" />} 
          label="AI助手"
          active={isActive("/ai")}
          onClick={() => navigate("/ai")}
        />

        {/* AI Feature Highlight */}
        {!isActive("/ai") && (
          <div className="mt-4 mx-2 p-3 rounded-xl bg-gradient-to-br from-[#F0F5FF] to-[#E6F0FF] border border-[#1890FF]/20 relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1890FF]/10 to-transparent rounded-full -mr-10 -mt-10" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#1890FF]" />
                <span className="text-[#1890FF] font-semibold" style={{ fontSize: '12px' }}>
                  AI智能助手
                </span>
              </div>
              <p className="text-[#666666] mb-2" style={{ fontSize: '11px', lineHeight: '1.5' }}>
                让AI帮你分析数据、生成报告、查询信息
              </p>
              <button 
                onClick={() => navigate("/ai")}
                className="text-[#1890FF] font-medium hover:underline" 
                style={{ fontSize: '11px' }}
              >
                立即体验 →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom section - System info */}
      <div className="p-4 border-t border-[#E8E8E8]/50 bg-gradient-to-b from-transparent to-[#F5F7FA]/30">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-[#E8E8E8]/50">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#52C41A] to-[#73D13D] shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#52C41A] animate-pulse" />
            </div>
            <span className="text-[#52C41A] font-medium" style={{ fontSize: '11px' }}>系统运行正常</span>
          </div>
          <div className="text-[#999999] space-y-1" style={{ fontSize: '11px' }}>
            <div className="flex justify-between">
              <span>版本号</span>
              <span className="font-medium text-[#666666]">v1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>当前用户</span>
              <span className="font-medium text-[#666666]">张三</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
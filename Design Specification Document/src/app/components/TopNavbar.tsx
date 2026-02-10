import { Search, Bell, User, Zap } from "lucide-react";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { SearchDialog } from "./SearchDialog";
import { QuickAccessPanel } from "./QuickAccessPanel";
import { cn } from "./ui/utils";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function TopNavbar() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickAccessOpen, setQuickAccessOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      
      // ESC to close quick access
      if (e.key === 'Escape' && quickAccessOpen) {
        setQuickAccessOpen(false);
      }

      // Cmd/Ctrl + Number for quick navigation
      if ((e.metaKey || e.ctrlKey) && e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        const pages = ['/', '/projects', '/drawings', '/export', '/issues', '/ai'];
        const pageIndex = parseInt(e.key) - 1;
        if (pages[pageIndex]) {
          navigate(pages[pageIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quickAccessOpen, navigate]);

  return (
    <>
      <div className="h-16 bg-gradient-to-r from-[#1E3A5F] via-[#244A70] to-[#1E3A5F] flex items-center justify-between px-6 relative overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        {/* Left section - Logo and system name */}
        <div className="flex items-center gap-4 relative z-10">
          <div className="relative group cursor-pointer" onClick={() => navigate("/")}>
            <div className="absolute inset-0 bg-[#1890FF] rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2L3 7V13C3 16.5 6 18 10 18C14 18 17 16.5 17 13V7L10 2Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 10V14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold" style={{ fontSize: '18px' }}>
                LANPEC
              </span>
              <span className="px-2 py-0.5 bg-white/10 backdrop-blur-sm text-white/80 rounded-md text-[10px] font-medium border border-white/20">
                企业版
              </span>
            </div>
            <span className="text-white/60 text-[11px]">
              工程数据智存平台
            </span>
          </div>
        </div>

        {/* Center section - Global search */}
        <div className="flex-1 max-w-[480px] mx-8 relative z-10">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 group-hover:text-white/60 w-4 h-4 transition-colors pointer-events-none" />
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full h-11 pl-12 pr-12 bg-white/10 backdrop-blur-md border border-white/20 text-white/60 placeholder:text-white/40 rounded-xl hover:bg-white/15 focus:bg-white/20 focus:border-white/40 transition-all shadow-lg text-left"
              style={{ fontSize: '14px' }}
            >
              全局搜索：项目 / 图纸 / 设备位号 / 问题编号...
            </button>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1 opacity-60 pointer-events-none">
              <kbd className="px-1.5 py-0.5 bg-white/10 text-white/60 rounded text-[10px] font-medium border border-white/20">⌘</kbd>
              <kbd className="px-1.5 py-0.5 bg-white/10 text-white/60 rounded text-[10px] font-medium border border-white/20">K</kbd>
            </div>
          </div>
        </div>

        {/* Right section - Notifications and user */}
        <div className="flex items-center gap-3 relative z-10">
          {/* Quick Action Button */}
          <button 
            onClick={() => setQuickAccessOpen(!quickAccessOpen)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 backdrop-blur-sm rounded-lg transition-all border group",
              quickAccessOpen 
                ? "bg-white/20 border-white/40" 
                : "bg-white/10 hover:bg-white/15 border-white/20"
            )}
          >
            <Zap className="w-4 h-4 text-white/80 group-hover:text-white transition-colors" />
            <span className="text-white/80 group-hover:text-white text-[13px] font-medium transition-colors">
              快捷操作
            </span>
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 hover:bg-white/10 backdrop-blur-sm rounded-lg transition-all group border border-transparent hover:border-white/20">
            <Bell className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gradient-to-r from-[#FF4D4F] to-[#FF7875] rounded-full shadow-lg">
              <span className="absolute inset-0 bg-[#FF4D4F] rounded-full animate-ping opacity-75" />
            </span>
          </button>
          
          {/* User Avatar */}
          <div className="flex items-center gap-3 pl-3 border-l border-white/20">
            <div className="text-right">
              <div className="text-white text-[13px] font-medium">张三</div>
              <div className="text-white/60 text-[11px]">系统管理员</div>
            </div>
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-[#1890FF] rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity" />
              <Avatar className="w-10 h-10 border-2 border-white/20 group-hover:border-white/40 transition-all">
                <AvatarFallback className="bg-gradient-to-br from-[#1890FF] to-[#40A9FF] text-white font-medium">
                  <User className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      
      {/* Quick Access Panel */}
      <QuickAccessPanel open={quickAccessOpen} onOpenChange={setQuickAccessOpen} />
    </>
  );
}
import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";

export function SearchHint() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has seen the hint before
    const hasSeenHint = localStorage.getItem('hasSeenSearchHint');
    
    if (!hasSeenHint) {
      // Show hint after 2 seconds
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('hasSeenSearchHint', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl p-5 border border-[#E8E8E8] relative overflow-hidden max-w-sm" style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)' }}>
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1890FF]/10 to-transparent rounded-full -mr-16 -mt-16" />
        
        <div className="relative">
          <button
            onClick={handleClose}
            className="absolute -top-2 -right-2 p-1.5 hover:bg-[#F5F7FA] rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center flex-shrink-0 shadow-lg">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1A1A1A] mb-1" style={{ fontSize: '15px' }}>
                💡 快速搜索提示
              </h3>
              <p className="text-[#666666] leading-relaxed" style={{ fontSize: '13px' }}>
                使用全局搜索功能，快速查找项目、图纸、设备和问题
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F0F5FF] to-[#E6F0FF] rounded-xl p-3 border border-[#1890FF]/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#1A1A1A] font-medium" style={{ fontSize: '13px' }}>
                按下快捷键打开搜索
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-2 bg-white rounded-lg border border-[#E8E8E8] shadow-sm">
                <kbd className="px-2 py-1 bg-[#F5F7FA] text-[#1A1A1A] rounded text-[11px] font-semibold border border-[#E8E8E8]">
                  ⌘
                </kbd>
                <span className="text-[#999999] mx-1">+</span>
                <kbd className="px-2 py-1 bg-[#F5F7FA] text-[#1A1A1A] rounded text-[11px] font-semibold border border-[#E8E8E8]">
                  K
                </kbd>
              </div>
              <span className="text-[#999999]" style={{ fontSize: '12px' }}>或</span>
              <div className="flex items-center gap-1 px-3 py-2 bg-white rounded-lg border border-[#E8E8E8] shadow-sm">
                <kbd className="px-2 py-1 bg-[#F5F7FA] text-[#1A1A1A] rounded text-[11px] font-semibold border border-[#E8E8E8]">
                  Ctrl
                </kbd>
                <span className="text-[#999999] mx-1">+</span>
                <kbd className="px-2 py-1 bg-[#F5F7FA] text-[#1A1A1A] rounded text-[11px] font-semibold border border-[#E8E8E8]">
                  K
                </kbd>
              </div>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full mt-3 py-2 bg-gradient-to-r from-[#1E3A5F] to-[#2A5080] hover:from-[#2A4A6F] hover:to-[#365890] text-white rounded-lg font-medium transition-all text-[13px]"
          >
            知道了
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { 
  Zap, 
  Plus, 
  Search, 
  Folder, 
  FileText, 
  Database, 
  AlertTriangle, 
  BarChart3,
  Download,
  Upload,
  FileSpreadsheet,
  Settings,
  Users,
  Calendar,
  Bell,
  Bookmark,
  X,
  ChevronRight,
  Clock
} from "lucide-react";
import { cn } from "./ui/utils";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { useNavigate } from "react-router-dom";

interface QuickAccessPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  action: () => void;
  badge?: string;
  shortcut?: string;
}

export function QuickAccessPanel({ open, onOpenChange }: QuickAccessPanelProps) {
  const navigate = useNavigate();
  const [recentActions, setRecentActions] = useState<string[]>([
    "创建新项目",
    "查看图纸库",
    "导出业绩报告",
  ]);

  const handleAction = (action: QuickAction) => {
    // Add to recent actions
    setRecentActions((prev) => {
      const newRecent = [action.label, ...prev.filter((a) => a !== action.label)].slice(0, 5);
      return newRecent;
    });

    // Execute action
    action.action();
    onOpenChange(false);
  };

  const quickActions: QuickAction[] = [
    // Navigation Actions
    {
      id: "nav-workbench",
      label: "打开工作台",
      description: "查看项目概览和统计",
      icon: <Folder className="w-5 h-5" />,
      color: "text-[#1890FF]",
      bgColor: "bg-[#E6F7FF]",
      action: () => navigate("/"),
      shortcut: "⌘1",
    },
    {
      id: "nav-projects",
      label: "项目管理",
      description: "管理所有项目",
      icon: <Folder className="w-5 h-5" />,
      color: "text-[#1890FF]",
      bgColor: "bg-[#E6F7FF]",
      action: () => navigate("/projects"),
      badge: "12",
      shortcut: "⌘2",
    },
    {
      id: "nav-drawings",
      label: "图纸检索",
      description: "查找和管理图纸",
      icon: <FileText className="w-5 h-5" />,
      color: "text-[#722ED1]",
      bgColor: "bg-[#F9F0FF]",
      action: () => navigate("/drawings"),
      badge: "48",
      shortcut: "⌘3",
    },
    {
      id: "nav-export",
      label: "业绩导出",
      description: "导出业绩报告",
      icon: <FileSpreadsheet className="w-5 h-5" />,
      color: "text-[#52C41A]",
      bgColor: "bg-[#F6FFED]",
      action: () => navigate("/export"),
      shortcut: "⌘4",
    },
    {
      id: "nav-issues",
      label: "问题追踪",
      description: "查看和处理问题",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "text-[#FA8C16]",
      bgColor: "bg-[#FFF7E6]",
      action: () => navigate("/issues"),
      badge: "10",
      shortcut: "⌘5",
    },
    {
      id: "nav-ai",
      label: "AI助手",
      description: "智能问答和分析",
      icon: <Zap className="w-5 h-5" />,
      color: "text-[#13C2C2]",
      bgColor: "bg-[#E6FFFB]",
      action: () => navigate("/ai"),
      shortcut: "⌘6",
    },

    // Quick Actions
    {
      id: "action-create-project",
      label: "创建新项目",
      description: "快速创建压力容器项目",
      icon: <Plus className="w-5 h-5" />,
      color: "text-[#1890FF]",
      bgColor: "bg-[#E6F7FF]",
      action: () => {
        navigate("/projects");
        // Trigger create dialog
        setTimeout(() => {
          console.log("Open create project dialog");
        }, 300);
      },
      shortcut: "⌘N",
    },
    {
      id: "action-search",
      label: "全局搜索",
      description: "搜索项目、图纸、设备",
      icon: <Search className="w-5 h-5" />,
      color: "text-[#722ED1]",
      bgColor: "bg-[#F9F0FF]",
      action: () => {
        // Trigger search dialog
        console.log("Open search dialog");
      },
      shortcut: "⌘K",
    },
    {
      id: "action-upload",
      label: "上传图纸",
      description: "批量上传设计图纸",
      icon: <Upload className="w-5 h-5" />,
      color: "text-[#13C2C2]",
      bgColor: "bg-[#E6FFFB]",
      action: () => {
        navigate("/drawings");
        console.log("Open upload dialog");
      },
    },
    {
      id: "action-export",
      label: "导出报告",
      description: "导出业绩统计报告",
      icon: <Download className="w-5 h-5" />,
      color: "text-[#52C41A]",
      bgColor: "bg-[#F6FFED]",
      action: () => {
        navigate("/export");
      },
    },
    {
      id: "action-statistics",
      label: "数据统计",
      description: "查看详细数据分析",
      icon: <BarChart3 className="w-5 h-5" />,
      color: "text-[#FA8C16]",
      bgColor: "bg-[#FFF7E6]",
      action: () => {
        navigate("/export");
        console.log("Show statistics");
      },
    },
  ];

  // Group actions
  const navigationActions = quickActions.filter(a => a.id.startsWith("nav-"));
  const operationActions = quickActions.filter(a => a.id.startsWith("action-"));

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 animate-in fade-in duration-200"
        onClick={() => onOpenChange(false)}
      />

      {/* Panel */}
      <div className="fixed right-0 top-16 bottom-0 w-[420px] bg-white shadow-2xl z-50 animate-in slide-in-from-right duration-300 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E8E8E8] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#1890FF]/5 to-transparent rounded-full -mr-20 -mt-20" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center shadow-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-[#1A1A1A]" style={{ fontSize: '16px' }}>
                快捷操作
              </h2>
              <p className="text-[#999999]" style={{ fontSize: '12px' }}>
                快速访问常用功能
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors relative z-10"
          >
            <X className="w-5 h-5 text-[#666666]" />
          </button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-5">
          <div className="space-y-6">
            {/* Recent Actions */}
            {recentActions.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-[#999999]" />
                  <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                    最近使用
                  </span>
                </div>
                <div className="space-y-2">
                  {recentActions.map((actionLabel, index) => {
                    const action = quickActions.find(a => a.label === actionLabel);
                    if (!action) return null;
                    return (
                      <button
                        key={index}
                        onClick={() => handleAction(action)}
                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#F5F7FA] transition-all text-left group border border-transparent hover:border-[#E8E8E8]"
                      >
                        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0", action.bgColor, action.color)}>
                          {action.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-[#1A1A1A] group-hover:text-[#1890FF] transition-colors truncate" style={{ fontSize: '14px' }}>
                            {action.label}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#999999] group-hover:text-[#1890FF] transition-colors" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Folder className="w-4 h-4 text-[#999999]" />
                <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                  页面导航
                </span>
              </div>
              <div className="space-y-2">
                {navigationActions.map((action) => (
                  <button
                    key={action.id}
                    onClick={() => handleAction(action)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#F5F7FA] transition-all text-left group border border-transparent hover:border-[#E8E8E8]"
                  >
                    <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform", action.bgColor, action.color)}>
                      {action.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-medium text-[#1A1A1A] group-hover:text-[#1890FF] transition-colors truncate" style={{ fontSize: '14px' }}>
                          {action.label}
                        </span>
                        {action.badge && (
                          <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                            {action.badge}
                          </Badge>
                        )}
                      </div>
                      <div className="text-[#999999] truncate" style={{ fontSize: '12px' }}>
                        {action.description}
                      </div>
                    </div>
                    {action.shortcut && (
                      <kbd className="hidden group-hover:block px-2 py-1 bg-[#F5F7FA] text-[#999999] rounded text-[10px] font-medium border border-[#E8E8E8]">
                        {action.shortcut}
                      </kbd>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Operations */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-[#999999]" />
                <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                  快速操作
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {operationActions.map((action) => (
                  <button
                    key={action.id}
                    onClick={() => handleAction(action)}
                    className="flex flex-col items-start gap-2 p-4 rounded-xl hover:bg-[#F5F7FA] transition-all text-left group border border-transparent hover:border-[#E8E8E8] hover:shadow-md relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-current/5 to-transparent rounded-full -mr-8 -mt-8 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: action.color.replace('text-', '#') }} />
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform relative z-10", action.bgColor, action.color)}>
                      {action.icon}
                    </div>
                    <div className="relative z-10">
                      <div className="font-medium text-[#1A1A1A] group-hover:text-[#1890FF] transition-colors mb-1" style={{ fontSize: '13px' }}>
                        {action.label}
                      </div>
                      <div className="text-[#999999] leading-snug" style={{ fontSize: '11px' }}>
                        {action.description}
                      </div>
                    </div>
                    {action.shortcut && (
                      <kbd className="absolute top-2 right-2 px-1.5 py-0.5 bg-white/80 text-[#999999] rounded text-[9px] font-medium border border-[#E8E8E8] opacity-0 group-hover:opacity-100 transition-opacity">
                        {action.shortcut}
                      </kbd>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* System Actions */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Settings className="w-4 h-4 text-[#999999]" />
                <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                  系统功能
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { label: "通知中心", icon: <Bell className="w-4 h-4" />, badge: "5" },
                  { label: "收藏夹", icon: <Bookmark className="w-4 h-4" /> },
                  { label: "日程安排", icon: <Calendar className="w-4 h-4" /> },
                  { label: "团队成员", icon: <Users className="w-4 h-4" /> },
                ].map((item, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#F5F7FA] transition-all text-left group border border-transparent hover:border-[#E8E8E8]"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] group-hover:bg-[#E6F7FF] flex items-center justify-center text-[#666666] group-hover:text-[#1890FF] transition-all">
                      {item.icon}
                    </div>
                    <span className="flex-1 font-medium text-[#1A1A1A] group-hover:text-[#1890FF] transition-colors" style={{ fontSize: '14px' }}>
                      {item.label}
                    </span>
                    {item.badge && (
                      <Badge className="bg-[#FF4D4F] text-white text-[10px] h-5 px-2">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Keyboard Shortcuts Hint */}
            <div className="bg-gradient-to-br from-[#F0F5FF] to-[#E6F0FF] rounded-xl p-4 border border-[#1890FF]/20">
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-[#1890FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white font-bold" style={{ fontSize: '11px' }}>💡</span>
                </div>
                <div>
                  <div className="text-[#1890FF] font-semibold mb-1" style={{ fontSize: '13px' }}>
                    快捷键提示
                  </div>
                  <div className="text-[#666666] space-y-1" style={{ fontSize: '11px' }}>
                    <div>• 使用 ⌘1-6 快速切换页面</div>
                    <div>• 使用 ⌘K 打开全局搜索</div>
                    <div>• 使用 ⌘N 创建新项目</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="p-4 border-t border-[#E8E8E8] bg-[#FAFBFC]">
          <div className="text-center text-[#999999]" style={{ fontSize: '11px' }}>
            按 <kbd className="px-1.5 py-0.5 bg-white rounded text-[10px] font-medium border border-[#E8E8E8] mx-1">ESC</kbd> 关闭面板
          </div>
        </div>
      </div>
    </>
  );
}
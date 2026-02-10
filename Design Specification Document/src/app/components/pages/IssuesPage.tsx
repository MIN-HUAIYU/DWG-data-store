import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Calendar,
  Clock,
  User,
  Tag,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader,
  ChevronRight,
  Paperclip,
  MessageSquare,
  Edit,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { mockIssues, type IssueData } from "@/app/data/mockData";

// Config maps using Chinese keys from mockData
const typeConfig: Record<string, { label: string; color: string; bgColor: string; borderColor: string }> = {
  "制造问题": { label: "制造问题", color: "text-[#FA8C16]", bgColor: "bg-[#FFF7E6]", borderColor: "border-[#FA8C16]/20" },
  "质量问题": { label: "质量问题", color: "text-[#FF4D4F]", bgColor: "bg-[#FFF1F0]", borderColor: "border-[#FF4D4F]/20" },
  "现场泄漏问题": { label: "现场问题", color: "text-[#1890FF]", bgColor: "bg-[#E6F7FF]", borderColor: "border-[#1890FF]/20" },
  "设计问题": { label: "设计问题", color: "text-[#722ED1]", bgColor: "bg-[#F9F0FF]", borderColor: "border-[#722ED1]/20" },
};

const statusConfig: Record<string, { label: string; icon: any; color: string; bgColor: string }> = {
  "待处理": { label: "待处理", icon: AlertCircle, color: "text-[#FA8C16]", bgColor: "bg-[#FFF7E6]" },
  "处理中": { label: "处理中", icon: Loader, color: "text-[#1890FF]", bgColor: "bg-[#E6F7FF]" },
  "已解决": { label: "已解决", icon: CheckCircle2, color: "text-[#52C41A]", bgColor: "bg-[#F6FFED]" },
  "已关闭": { label: "已关闭", icon: XCircle, color: "text-[#8C8C8C]", bgColor: "bg-[#FAFAFA]" },
};

const severityConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  "紧急": { label: "紧急", color: "text-[#FF4D4F]", bgColor: "bg-[#FF4D4F]" },
  "重要": { label: "重要", color: "text-[#FA8C16]", bgColor: "bg-[#FA8C16]" },
  "一般": { label: "一般", color: "text-[#1890FF]", bgColor: "bg-[#1890FF]" },
  "轻微": { label: "轻微", color: "text-[#52C41A]", bgColor: "bg-[#52C41A]" },
};

export function IssuesPage() {
  const [issues, setIssues] = useState<IssueData[]>(mockIssues);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [selectedIssue, setSelectedIssue] = useState<IssueData | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"date" | "severity" | "status">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [searchParams] = useSearchParams();
  const initialIssueId = searchParams.get("issueId");

  // Handle initial issue selection from URL
  useEffect(() => {
    if (initialIssueId) {
      const issue = mockIssues.find(i => i.id === Number(initialIssueId));
      if (issue) {
        setSelectedIssue(issue);
        setDetailsOpen(true);
      }
    } else {
      // If no ID in URL (e.g. back button pressed), close the dialog
      setDetailsOpen(false);
      setSelectedIssue(null);
    }
  }, [initialIssueId]);

  // Filter and sort issues
  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.issueNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.equipmentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || issue.issueType === selectedType;
    const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus;
    const matchesSeverity = selectedSeverity === "all" || issue.severity === selectedSeverity;
    return matchesSearch && matchesType && matchesStatus && matchesSeverity;
  }).sort((a, b) => {
    let comparison = 0;
    
    if (sortBy === "date") {
      comparison = new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime();
    } else if (sortBy === "severity") {
      const severityOrder = { "紧急": 4, "重要": 3, "一般": 2, "轻微": 1 };
      comparison = severityOrder[b.severity as keyof typeof severityOrder] - severityOrder[a.severity as keyof typeof severityOrder];
    } else if (sortBy === "status") {
      const statusOrder = { "待处理": 4, "处理中": 3, "已解决": 2, "已关闭": 1 };
      comparison = statusOrder[b.status as keyof typeof statusOrder] - statusOrder[a.status as keyof typeof statusOrder];
    }
    
    return sortOrder === "asc" ? -comparison : comparison;
  });

  // Statistics
  const stats = {
    total: issues.length,
    pending: issues.filter((i) => i.status === "待处理").length,
    processing: issues.filter((i) => i.status === "处理中").length,
    resolved: issues.filter((i) => i.status === "已解决").length,
  };

  const handleViewDetails = (issue: IssueData) => {
    setSelectedIssue(issue);
    setDetailsOpen(true);
  };

  const handleCloseDetails = (open: boolean) => {
    setDetailsOpen(open);
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-[#F5F7FA] via-[#FAFBFC] to-[#F0F2F5]">
      {/* Header with animated background */}
      <div className="bg-white border-b border-[#E8E8E8] px-8 py-6 relative overflow-hidden shadow-sm">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FA8C16]/5 via-transparent to-[#FFAD33]/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FA8C16] to-transparent rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#FFAD33]/8 to-transparent rounded-full blur-3xl -ml-40 -mb-40" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FA8C16] to-[#FFAD33] rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#FA8C16] to-[#FFAD33] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-[#1A1A1A] font-bold mb-1" style={{ fontSize: '22px' }}>
                  问题追踪管理
                </h1>
                <p className="text-[#999999] flex items-center gap-2" style={{ fontSize: '13px' }}>
                  <span>制造与质量问题全流程管理</span>
                  <span className="w-1 h-1 bg-[#999999] rounded-full" />
                  <span className="text-[#1890FF] font-medium">实时追踪</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2 border-[#E8E8E8] hover:border-[#1890FF] hover:text-[#1890FF] transition-all shadow-sm hover:shadow-md">
                <Download className="w-4 h-4" />
                导出报告
              </Button>
              <Button className="gap-2 bg-gradient-to-r from-[#FA8C16] to-[#FFAD33] hover:from-[#FFAD33] hover:to-[#FA8C16] shadow-lg hover:shadow-xl transition-all hover:scale-105" onClick={() => setCreateOpen(true)}>
                <Plus className="w-4 h-4" />
                新建问题
              </Button>
            </div>
          </div>

          {/* Enhanced Statistics Cards */}
          <div className="grid grid-cols-4 gap-5">
            {[
              { label: "待处理", value: stats.pending, color: "from-[#FA8C16] to-[#FFAD33]", icon: AlertCircle, trend: "+2", trendUp: true },
              { label: "处理中", value: stats.processing, color: "from-[#1890FF] to-[#40A9FF]", icon: Loader, trend: "+1", trendUp: true },
              { label: "已解决", value: stats.resolved, color: "from-[#52C41A] to-[#73D13D]", icon: CheckCircle2, trend: "+3", trendUp: true },
              { label: "问题总数", value: stats.total, color: "from-[#722ED1] to-[#9254DE]", icon: AlertTriangle, trend: "+6", trendUp: true },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-[#E8E8E8] hover:border-[#FA8C16]/30 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden cursor-pointer transform hover:-translate-y-1"
              >
                {/* Animated background */}
                <div className={cn("absolute top-0 right-0 w-40 h-40 bg-gradient-to-br opacity-5 group-hover:opacity-10 rounded-full -mr-20 -mt-20 transition-opacity duration-500", stat.color)} />
                <div className="absolute inset-0">
                  <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-br from-[#FA8C16] to-[#FFAD33] rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-ping" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="relative">
                      <div className={cn("absolute inset-0 bg-gradient-to-br rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity", stat.color)} />
                      <div className={cn("relative w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300", stat.color)}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F6FFED] text-[#52C41A] transition-all" style={{ fontSize: '12px' }}>
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span className="font-semibold">{stat.trend}</span>
                    </div>
                  </div>
                  <div className="text-[#1A1A1A] font-bold mb-2 group-hover:scale-110 transition-transform origin-left" style={{ fontSize: '28px' }}>
                    {stat.value}
                  </div>
                  <div className="text-[#666666] group-hover:text-[#1A1A1A] transition-colors font-medium" style={{ fontSize: '14px' }}>
                    {stat.label}
                  </div>
                  <div className="mt-3 h-1.5 bg-[#F0F2F5] rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full bg-gradient-to-r transition-all duration-1000 rounded-full", stat.color)}
                      style={{ width: stats.total > 0 ? `${(stat.value / stats.total) * 100}%` : '0%' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Filters and Search */}
      <div className="bg-white border-b border-[#E8E8E8] px-8 py-5 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#999999] group-hover:text-[#1890FF] w-4 h-4 transition-colors" />
            <Input
              placeholder="搜索问题编号、标题、设备位号..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 h-11 border-[#E8E8E8] hover:border-[#1890FF] focus:border-[#1890FF] transition-all shadow-sm hover:shadow-md rounded-xl"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-[#F5F7FA] rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-[#999999]" />
              </button>
            )}
          </div>

          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-44 h-11 border-[#E8E8E8] hover:border-[#1890FF] transition-all shadow-sm hover:shadow-md rounded-xl">
              <SelectValue placeholder="问题类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类型</SelectItem>
              <SelectItem value="制造问题">🔧 制造问题</SelectItem>
              <SelectItem value="质量问题">🎯 质量问题</SelectItem>
              <SelectItem value="现场泄漏问题">📍 现场问题</SelectItem>
              <SelectItem value="设计问题">📐 设计问题</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-44 h-11 border-[#E8E8E8] hover:border-[#1890FF] transition-all shadow-sm hover:shadow-md rounded-xl">
              <SelectValue placeholder="状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="待处理">⚠️ 待处理</SelectItem>
              <SelectItem value="处理中">🔄 处理中</SelectItem>
              <SelectItem value="已解决">✅ 已解决</SelectItem>
              <SelectItem value="已关闭">⭕ 已关闭</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
            <SelectTrigger className="w-44 h-11 border-[#E8E8E8] hover:border-[#1890FF] transition-all shadow-sm hover:shadow-md rounded-xl">
              <SelectValue placeholder="优先级" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部优先级</SelectItem>
              <SelectItem value="紧急">🔴 紧急</SelectItem>
              <SelectItem value="重要">🟠 重要</SelectItem>
              <SelectItem value="一般">🔵 一般</SelectItem>
              <SelectItem value="轻微">🟢 轻微</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[#999999]" style={{ fontSize: '13px' }}>
              <div className="w-2 h-2 bg-[#1890FF] rounded-full animate-pulse" />
              <span>找到</span>
              <span className="font-bold text-[#1890FF] text-[15px]">{filteredIssues.length}</span>
              <span>个问题</span>
            </div>
            {(selectedType !== "all" || selectedStatus !== "all" || selectedSeverity !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedType("all");
                  setSelectedStatus("all");
                  setSelectedSeverity("all");
                }}
                className="h-7 px-3 text-[#999999] hover:text-[#1890FF] hover:bg-[#E6F7FF] rounded-lg transition-all"
                style={{ fontSize: '12px' }}
              >
                <X className="w-3 h-3 mr-1" />
                清除筛选
              </Button>
            )}
          </div>
          {(selectedType !== "all" || selectedStatus !== "all" || selectedSeverity !== "all") && (
            <div className="flex items-center gap-2">
              {selectedType !== "all" && (
                <Badge className="bg-[#F9F0FF] text-[#722ED1] border border-[#722ED1]/20 px-3 py-1">
                  {typeConfig[selectedType as keyof typeof typeConfig]?.label}
                </Badge>
              )}
              {selectedStatus !== "all" && (
                <Badge className="bg-[#E6F7FF] text-[#1890FF] border border-[#1890FF]/20 px-3 py-1">
                  {statusConfig[selectedStatus as keyof typeof statusConfig]?.label}
                </Badge>
              )}
              {selectedSeverity !== "all" && (
                <Badge className="bg-[#FFF7E6] text-[#FA8C16] border border-[#FA8C16]/20 px-3 py-1">
                  {severityConfig[selectedSeverity as keyof typeof severityConfig]?.label}
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Issues List */}
      <ScrollArea className="flex-1 px-8 py-6">
        <div className="space-y-4">
          {filteredIssues.map((issue, index) => {
            const StatusIcon = statusConfig[issue.status]?.icon || AlertCircle;
            const typeInfo = typeConfig[issue.issueType] || typeConfig["制造问题"];
            const statusInfo = statusConfig[issue.status] || statusConfig["待处理"];
            const severityInfo = severityConfig[issue.severity] || severityConfig["一般"];

            return (
              <div
                key={issue.id}
                className="bg-white rounded-2xl p-6 border border-[#E8E8E8] hover:border-[#1890FF]/40 hover:shadow-2xl transition-all duration-300 group cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
                onClick={() => handleViewDetails(issue)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Gradient overlay */}
                <div className={cn("absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-5 transition-opacity duration-300", typeInfo.color)} />
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1890FF]/5 to-transparent rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex items-start gap-5 relative z-10">
                  {/* Enhanced Priority Indicator */}
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn("w-1.5 h-full min-h-[80px] rounded-full shadow-lg transition-all duration-300 group-hover:w-2 group-hover:shadow-xl", severityInfo.bgColor)} />
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-[11px] shadow-md group-hover:scale-110 transition-transform", severityInfo.bgColor)}>
                      {issue.severity.slice(0, 1)}
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span className="text-[#999999] font-mono bg-[#F5F7FA] px-3 py-1 rounded-lg group-hover:bg-[#E6F7FF] group-hover:text-[#1890FF] transition-all" style={{ fontSize: '13px' }}>
                          {issue.issueNumber}
                        </span>
                        <h3 className="text-[#1A1A1A] font-bold truncate group-hover:text-[#1890FF] transition-colors" style={{ fontSize: '16px' }}>
                          {issue.title}
                        </h3>
                        <Badge className={cn("h-6 px-3 text-[11px] border shadow-sm font-medium", typeInfo.color, typeInfo.bgColor, typeInfo.borderColor)}>
                          {typeInfo.label}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-xl shadow-sm group-hover:shadow-md transition-all", statusInfo.bgColor, statusInfo.color)}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="font-medium" style={{ fontSize: '13px' }}>{statusInfo.label}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#666666] mb-5 line-clamp-2 leading-relaxed" style={{ fontSize: '14px' }}>
                      {issue.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6 text-[#999999]" style={{ fontSize: '13px' }}>
                        <div className="flex items-center gap-2 bg-[#F5F7FA] px-3 py-1.5 rounded-lg group-hover:bg-[#E6F7FF] transition-colors">
                          <Tag className="w-4 h-4" />
                          <span className="font-medium">{issue.equipmentName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span className="truncate max-w-[200px]">{issue.projectName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>负责人：{issue.assignee}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{issue.createdTime}</span>
                        </div>
                        {issue.dueDate && (
                          <div className="flex items-center gap-2 text-[#FA8C16] bg-[#FFF7E6] px-3 py-1.5 rounded-lg">
                            <Calendar className="w-4 h-4" />
                            <span className="font-medium">截止：{issue.dueDate}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-5">
                        <div className="flex items-center gap-2 text-[#999999] bg-[#F5F7FA] px-3 py-1.5 rounded-lg group-hover:bg-[#E6F7FF] group-hover:text-[#1890FF] transition-all" style={{ fontSize: '13px' }}>
                          <Paperclip className="w-4 h-4" />
                          <span className="font-medium">{issue.attachments || 0}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#999999] bg-[#F5F7FA] px-3 py-1.5 rounded-lg group-hover:bg-[#E6F7FF] group-hover:text-[#1890FF] transition-all" style={{ fontSize: '13px' }}>
                          <MessageSquare className="w-4 h-4" />
                          <span className="font-medium">{issue.comments || 0}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#1890FF] opacity-0 group-hover:opacity-100 transition-all">
                          <span className="text-[13px] font-medium">查看详情</span>
                          <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredIssues.length === 0 && (
          <div className="text-center py-24">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FA8C16]/20 to-[#FFAD33]/20 rounded-full blur-2xl" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF0] flex items-center justify-center shadow-lg">
                <AlertTriangle className="w-12 h-12 text-[#999999]" />
              </div>
            </div>
            <div className="text-[#666666] font-semibold mb-2" style={{ fontSize: '18px' }}>
              暂无问题记录
            </div>
            <div className="text-[#999999] mb-6" style={{ fontSize: '14px' }}>
              {searchQuery ? "请尝试其他搜索条件或调整筛选器" : "点击右上角按钮创建第一个问题"}
            </div>
            {(selectedType !== "all" || selectedStatus !== "all" || selectedSeverity !== "all") && (
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedType("all");
                  setSelectedStatus("all");
                  setSelectedSeverity("all");
                }}
                className="gap-2 border-[#1890FF] text-[#1890FF] hover:bg-[#E6F7FF]"
              >
                <X className="w-4 h-4" />
                清除所有筛选条件
              </Button>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Issue Details Dialog */}
      {selectedIssue && (
        <IssueDetailsDialog
          issue={selectedIssue}
          open={detailsOpen}
          onOpenChange={handleCloseDetails}
        />
      )}

      {/* Create Issue Dialog */}
      <CreateIssueDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}

// Issue Details Dialog Component
function IssueDetailsDialog({
  issue,
  open,
  onOpenChange,
}: {
  issue: IssueData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const StatusIcon = statusConfig[issue.status]?.icon || AlertCircle;
  const typeInfo = typeConfig[issue.issueType] || typeConfig["制造问题"];
  const statusInfo = statusConfig[issue.status] || statusConfig["待处理"];
  const severityInfo = severityConfig[issue.severity] || severityConfig["一般"];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
        <DialogTitle className="sr-only">问题详情</DialogTitle>
        <DialogDescription className="sr-only">查看和编辑问题的详细信息</DialogDescription>
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8E8E8]">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FA8C16] to-[#FFAD33] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[#999999] font-mono" style={{ fontSize: '13px' }}>
                    {issue.issueNumber}
                  </span>
                  <Badge className={cn("h-5 px-2 text-[11px] border", typeInfo.color, typeInfo.bgColor, typeInfo.borderColor)}>
                    {typeInfo.label}
                  </Badge>
                  <div className={cn("flex items-center gap-1.5 px-2 py-0.5 rounded", statusInfo.bgColor, statusInfo.color)}>
                    <StatusIcon className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{statusInfo.label}</span>
                  </div>
                </div>
                <h2 className="text-[#1A1A1A] font-bold" style={{ fontSize: '18px' }}>
                  {issue.title}
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Edit className="w-4 h-4" />
                编辑
              </Button>
              <Button variant="outline" size="sm" className="gap-2 text-[#FF4D4F] hover:text-[#FF4D4F]">
                <Trash2 className="w-4 h-4" />
                删除
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-6 text-[#666666]" style={{ fontSize: '13px' }}>
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              <span>报告人：{issue.reporter}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>创建时间：{issue.createdTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>更新时间：{issue.updatedTime}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 px-6 py-5" style={{ maxHeight: 'calc(90vh - 200px)' }}>
          <div className="space-y-6">
            {/* Basic Info */}
            <div>
              <h3 className="text-[#1A1A1A] font-semibold mb-3" style={{ fontSize: '15px' }}>
                基本信息
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FAFBFC] rounded-lg p-4">
                  <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>项目名称</div>
                  <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{issue.projectName}</div>
                </div>
                <div className="bg-[#FAFBFC] rounded-lg p-4">
                  <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>设备位号</div>
                  <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{issue.equipmentName}</div>
                </div>
                <div className="bg-[#FAFBFC] rounded-lg p-4">
                  <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>问题位置</div>
                  <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{issue.equipmentPosition}</div>
                </div>
                <div className="bg-[#FAFBFC] rounded-lg p-4">
                  <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>负责人</div>
                  <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{issue.assignee}</div>
                </div>
                <div className="bg-[#FAFBFC] rounded-lg p-4">
                  <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>优先级</div>
                  <Badge className={cn("h-6 px-2 text-white", severityInfo.bgColor)}>
                    {severityInfo.label}
                  </Badge>
                </div>
                {issue.dueDate && (
                  <div className="bg-[#FAFBFC] rounded-lg p-4">
                    <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>截止日期</div>
                    <div className="text-[#FA8C16]" style={{ fontSize: '14px' }}>{issue.dueDate}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-[#1A1A1A] font-semibold mb-3" style={{ fontSize: '15px' }}>
                问题描述
              </h3>
              <div className="bg-[#FAFBFC] rounded-lg p-4">
                <p className="text-[#666666] leading-relaxed" style={{ fontSize: '14px' }}>
                  {issue.description}
                </p>
              </div>
            </div>

            {/* Attachments */}
            <div>
              <h3 className="text-[#1A1A1A] font-semibold mb-3" style={{ fontSize: '15px' }}>
                附件 ({issue.attachments || 0})
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "问题照片1.jpg", size: "2.3 MB", type: "image" },
                  { name: "检测报告.pdf", size: "1.8 MB", type: "pdf" },
                ].map((file, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-[#FAFBFC] rounded-lg hover:bg-[#F0F2F5] transition-colors group cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-[#1890FF]/10 flex items-center justify-center">
                      <Paperclip className="w-5 h-5 text-[#1890FF]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[#1A1A1A] truncate font-medium" style={{ fontSize: '13px' }}>
                        {file.name}
                      </div>
                      <div className="text-[#999999]" style={{ fontSize: '12px' }}>{file.size}</div>
                    </div>
                    <Download className="w-4 h-4 text-[#999999] group-hover:text-[#1890FF] transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <h3 className="text-[#1A1A1A] font-semibold mb-3" style={{ fontSize: '15px' }}>
                评论 ({issue.comments || 0})
              </h3>
              <div className="space-y-3 mb-4">
                {[
                  { user: "王工程师", time: "2小时前", content: "已安排返修，预计明天完成" },
                  { user: "张主管", time: "5小时前", content: "请尽快处理，项目进度紧张" },
                ].map((comment, index) => (
                  <div key={index} className="bg-[#FAFBFC] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-[#1890FF] flex items-center justify-center">
                        <span className="text-white text-[11px] font-medium">{comment.user[0]}</span>
                      </div>
                      <span className="text-[#1A1A1A] font-medium" style={{ fontSize: '13px' }}>{comment.user}</span>
                      <span className="text-[#999999]" style={{ fontSize: '12px' }}>{comment.time}</span>
                    </div>
                    <p className="text-[#666666] pl-8" style={{ fontSize: '13px' }}>{comment.content}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Input placeholder="添加评论..." className="flex-1" />
                <Button className="bg-[#1890FF] hover:bg-[#40A9FF]">发送</Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

// Create Issue Dialog Component
function CreateIssueDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>创建新问题</DialogTitle>
          <DialogDescription>填写问题信息并提交</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>问题标题 *</label>
              <Input placeholder="请输入问题标题" />
            </div>
            <div>
              <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>问题类型 *</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择问题类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manufacturing">制造问题</SelectItem>
                  <SelectItem value="quality">质量问题</SelectItem>
                  <SelectItem value="onsite">现场问题</SelectItem>
                  <SelectItem value="design">设计问题</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>优先级 *</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择优先级" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">高优先级</SelectItem>
                  <SelectItem value="medium">中优先级</SelectItem>
                  <SelectItem value="low">低优先级</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>负责人 *</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择负责人" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="zhang">张伟</SelectItem>
                  <SelectItem value="li">李明</SelectItem>
                  <SelectItem value="wang">王芳</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>关联项目</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择项目" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="p1">中石化炼化一体化项目</SelectItem>
                  <SelectItem value="p2">万华化学反应釜系统改造项目</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>设备位号</label>
              <Input placeholder="请输入设备位号" />
            </div>
          </div>

          <div>
            <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>问题位置</label>
            <Input placeholder="请输入问题具体位置" />
          </div>

          <div>
            <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>问题描述 *</label>
            <textarea
              className="w-full min-h-[120px] px-3 py-2 rounded-lg border border-[#E8E8E8] focus:border-[#1890FF] focus:outline-none resize-none"
              placeholder="请详细描述问题..."
              style={{ fontSize: '14px' }}
            />
          </div>

          <div>
            <label className="text-[#666666] mb-2 block" style={{ fontSize: '13px' }}>上传附件</label>
            <div className="border-2 border-dashed border-[#E8E8E8] rounded-lg p-8 text-center hover:border-[#1890FF] transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-[#999999] mx-auto mb-2" />
              <div className="text-[#666666]" style={{ fontSize: '14px' }}>点击或拖拽文件到此区域上传</div>
              <div className="text-[#999999] mt-1" style={{ fontSize: '12px' }}>支持 JPG、PNG、PDF、Excel 等格式</div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-[#E8E8E8]">
          <Button variant="outline" onClick={() => onOpenChange(false)}>取消</Button>
          <Button className="bg-gradient-to-r from-[#FA8C16] to-[#FFAD33] hover:from-[#FFAD33] hover:to-[#FA8C16]">
            创建问题
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

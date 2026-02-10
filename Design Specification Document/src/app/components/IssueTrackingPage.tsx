import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import { AlertTriangle, Plus, Search, Filter, Download, Eye, Edit2, CheckCircle, Clock, XCircle, AlertCircle } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface IssueData {
  id: number;
  issueNumber: string;
  projectName: string;
  productNumber: string;
  equipmentName: string;
  equipmentPosition: string;
  issueType: "制造问题" | "现场泄漏问题" | "设计问题" | "质量问题";
  severity: "紧急" | "重要" | "一般" | "轻微";
  status: "待处理" | "处理中" | "已解决" | "已关闭";
  description: string;
  reporter: string;
  assignee: string;
  createdTime: string;
  updatedTime: string;
  resolvedTime?: string;
}

const mockIssueData: IssueData[] = [
  {
    id: 1,
    issueNumber: "ISS-2025-001",
    projectName: "华能电厂冷却系统升级项目",
    productNumber: "LP-2025-002",
    equipmentName: "板式换热器",
    equipmentPosition: "E-102",
    issueType: "制造问题",
    severity: "重要",
    status: "处理中",
    description: "板片焊接处发现微小裂纹，需要重新焊接并进行探伤检测",
    reporter: "王五",
    assignee: "李四",
    createdTime: "2025-01-20 09:30",
    updatedTime: "2025-01-21 14:20",
  },
  {
    id: 2,
    issueNumber: "ISS-2025-002",
    projectName: "华能电厂冷却系统升级项目",
    productNumber: "LP-2025-002",
    equipmentName: "板式换热器",
    equipmentPosition: "E-103",
    issueType: "现场泄漏问题",
    severity: "紧急",
    status: "待处理",
    description: "现场安装后发现接口处有轻微泄漏，需紧急处理",
    reporter: "张三",
    assignee: "王五",
    createdTime: "2025-01-21 16:45",
    updatedTime: "2025-01-21 16:45",
  },
  {
    id: 3,
    issueNumber: "ISS-2025-003",
    projectName: "青岛啤酒厂发酵罐温控系统",
    productNumber: "LP-2025-003",
    equipmentName: "板式蒸发器",
    equipmentPosition: "E-201",
    issueType: "制造问题",
    severity: "一般",
    status: "已解决",
    description: "板片间距不均匀，已重新组装并检验合格",
    reporter: "李四",
    assignee: "张三",
    createdTime: "2025-01-18 10:15",
    updatedTime: "2025-01-20 15:30",
    resolvedTime: "2025-01-20 15:30",
  },
  {
    id: 4,
    issueNumber: "ISS-2025-004",
    projectName: "中海油海上平台换热设备维护",
    productNumber: "LP-2025-005",
    equipmentName: "管壳式换热器",
    equipmentPosition: "E-401",
    issueType: "设计问题",
    severity: "重要",
    status: "处理中",
    description: "换热面积计算偏差，需要重新核算并调整设计方案",
    reporter: "赵六",
    assignee: "李四",
    createdTime: "2025-01-19 14:20",
    updatedTime: "2025-01-21 10:00",
  },
  {
    id: 5,
    issueNumber: "ISS-2025-005",
    projectName: "中海油海上平台换热设备维护",
    productNumber: "LP-2025-005",
    equipmentName: "管壳式换热器",
    equipmentPosition: "E-402",
    issueType: "现场泄漏问题",
    severity: "紧急",
    status: "已解决",
    description: "法兰密封面损伤导致泄漏，已更换密封垫片并重新紧固",
    reporter: "张三",
    assignee: "王五",
    createdTime: "2025-01-17 08:30",
    updatedTime: "2025-01-18 16:00",
    resolvedTime: "2025-01-18 16:00",
  },
  {
    id: 6,
    issueNumber: "ISS-2025-006",
    projectName: "中海油海上平台换热设备维护",
    productNumber: "LP-2025-005",
    equipmentName: "管壳式换热器",
    equipmentPosition: "E-403",
    issueType: "质量问题",
    severity: "一般",
    status: "待处理",
    description: "表面处理不符合要求，需重新进行防腐处理",
    reporter: "王五",
    assignee: "张三",
    createdTime: "2025-01-21 11:00",
    updatedTime: "2025-01-21 11:00",
  },
  {
    id: 7,
    issueNumber: "ISS-2025-007",
    projectName: "上海石化储罐区扩建工程",
    productNumber: "LP-2025-006",
    equipmentName: "储罐",
    equipmentPosition: "T-101",
    issueType: "现场泄漏问题",
    severity: "重要",
    status: "处理中",
    description: "罐底焊缝出现渗漏，正在进行补焊作业",
    reporter: "李四",
    assignee: "赵六",
    createdTime: "2025-01-20 13:15",
    updatedTime: "2025-01-21 09:30",
  },
  {
    id: 8,
    issueNumber: "ISS-2024-128",
    projectName: "福建炼化一期项目换热设备采购",
    productNumber: "LP-2024-120",
    equipmentName: "焊接板式换热器",
    equipmentPosition: "E-501",
    issueType: "制造问题",
    severity: "轻微",
    status: "已关闭",
    description: "标识牌安装位置偏移，已重新安装",
    reporter: "张三",
    assignee: "李四",
    createdTime: "2024-12-18 15:30",
    updatedTime: "2024-12-19 10:00",
    resolvedTime: "2024-12-19 10:00",
  },
];

export function IssueTrackingPage() {
  const [filters, setFilters] = useState({
    projectName: "",
    issueType: "",
    severity: "",
    status: "",
    assignee: "",
  });

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<IssueData | null>(null);

  const [newIssue, setNewIssue] = useState({
    projectName: "",
    productNumber: "",
    equipmentName: "",
    equipmentPosition: "",
    issueType: "制造问题" as const,
    severity: "一般" as const,
    description: "",
    assignee: "",
  });

  const handleSelectRow = (id: number) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === mockIssueData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(mockIssueData.map(item => item.id));
    }
  };

  const handleViewDetail = (issue: IssueData) => {
    setSelectedIssue(issue);
    setDetailDialogOpen(true);
  };

  const handleCreateIssue = () => {
    console.log("创建问题:", newIssue);
    setCreateDialogOpen(false);
    // Reset form
    setNewIssue({
      projectName: "",
      productNumber: "",
      equipmentName: "",
      equipmentPosition: "",
      issueType: "制造问题",
      severity: "一般",
      description: "",
      assignee: "",
    });
  };

  // Statistics
  const totalIssues = mockIssueData.length;
  const pendingIssues = mockIssueData.filter(i => i.status === "待处理").length;
  const inProgressIssues = mockIssueData.filter(i => i.status === "处理中").length;
  const resolvedIssues = mockIssueData.filter(i => i.status === "已解决" || i.status === "已关闭").length;
  const urgentIssues = mockIssueData.filter(i => i.severity === "紧急" && (i.status === "待处理" || i.status === "处理中")).length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "紧急": return "text-[#FF4D4F] bg-[#FFF1F0]";
      case "重要": return "text-[#FA8C16] bg-[#FFF7E6]";
      case "一般": return "text-[#1890FF] bg-[#E6F7FF]";
      case "轻微": return "text-[#52C41A] bg-[#F6FFED]";
      default: return "text-[#666666] bg-[#F5F5F5]";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "待处理": return "text-[#FA8C16] bg-[#FFF7E6]";
      case "处理中": return "text-[#1890FF] bg-[#E6F7FF]";
      case "已解决": return "text-[#52C41A] bg-[#F6FFED]";
      case "已关闭": return "text-[#999999] bg-[#F5F5F5]";
      default: return "text-[#666666] bg-[#F5F5F5]";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "待处理": return <Clock className="w-4 h-4" />;
      case "处理中": return <AlertCircle className="w-4 h-4" />;
      case "已解决": return <CheckCircle className="w-4 h-4" />;
      case "已关闭": return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="p-5">
      <h1 className="font-bold text-[#1A1A1A] mb-5" style={{ fontSize: '20px' }}>
        问题追踪
      </h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-5 gap-4 mb-5">
        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-5 h-5 text-[#666666]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>问题总数</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '24px' }}>{totalIssues}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-5 h-5 text-[#FA8C16]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>待处理</div>
          <div className="text-[#FA8C16] font-bold" style={{ fontSize: '24px' }}>{pendingIssues}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="w-5 h-5 text-[#1890FF]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>处理中</div>
          <div className="text-[#1890FF] font-bold" style={{ fontSize: '24px' }}>{inProgressIssues}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-5 h-5 text-[#52C41A]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>已解决</div>
          <div className="text-[#52C41A] font-bold" style={{ fontSize: '24px' }}>{resolvedIssues}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>紧急问题</div>
          <div className="text-[#FF4D4F] font-bold" style={{ fontSize: '24px' }}>{urgentIssues}</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#F5F7FA] rounded-lg p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#666666]" />
            <span className="text-[#1A1A1A] font-medium" style={{ fontSize: '14px' }}>筛选条件</span>
          </div>
          <Button
            className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white h-9 px-4"
            onClick={() => setCreateDialogOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            新建问题
          </Button>
        </div>

        <div className="grid grid-cols-5 gap-3">
          <Input
            placeholder="项目名称"
            value={filters.projectName}
            onChange={(e) => setFilters({ ...filters, projectName: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Select value={filters.issueType} onValueChange={(value) => setFilters({ ...filters, issueType: value })}>
            <SelectTrigger className="h-9 bg-white border-[#E8E8E8]">
              <SelectValue placeholder="问题类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类型</SelectItem>
              <SelectItem value="制造问题">制造问题</SelectItem>
              <SelectItem value="现场泄漏问题">现场泄漏问题</SelectItem>
              <SelectItem value="设计问题">设计问题</SelectItem>
              <SelectItem value="质量问题">质量问题</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.severity} onValueChange={(value) => setFilters({ ...filters, severity: value })}>
            <SelectTrigger className="h-9 bg-white border-[#E8E8E8]">
              <SelectValue placeholder="严重程度" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部程度</SelectItem>
              <SelectItem value="紧急">紧急</SelectItem>
              <SelectItem value="重要">重要</SelectItem>
              <SelectItem value="一般">一般</SelectItem>
              <SelectItem value="轻微">轻微</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
            <SelectTrigger className="h-9 bg-white border-[#E8E8E8]">
              <SelectValue placeholder="处理状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="待处理">待处理</SelectItem>
              <SelectItem value="处理中">处理中</SelectItem>
              <SelectItem value="已解决">已解决</SelectItem>
              <SelectItem value="已关闭">已关闭</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="处理人"
            value={filters.assignee}
            onChange={(e) => setFilters({ ...filters, assignee: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />
        </div>

        <div className="flex items-center gap-2 mt-3">
          <Button className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white h-9 px-4">
            <Search className="w-4 h-4 mr-2" />
            搜索
          </Button>
          <Button variant="outline" className="h-9 px-3 border-[#E8E8E8]">
            重置
          </Button>
        </div>
      </div>

      {/* Issues Table */}
      <div className="bg-white rounded-lg overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F7FA] border-b border-[#E8E8E8]">
                <th className="px-4 py-3 text-left" style={{ fontSize: '13px', width: '48px' }}>
                  <Checkbox
                    checked={selectedRows.length === mockIssueData.length}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>问题编号</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>项目名称</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>设备位号</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>问题类型</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>严重程度</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>状态</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>处理人</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>创建时间</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {mockIssueData.map((item, index) => (
                <tr
                  key={item.id}
                  className={cn(
                    "border-b border-[#E8E8E8] transition-colors hover:bg-[#FAFBFC]",
                    selectedRows.includes(item.id) && "bg-[#E6F7FF]",
                    index % 2 === 1 && !selectedRows.includes(item.id) && "bg-[#FAFBFC]"
                  )}
                  style={{ height: '52px' }}
                >
                  <td className="px-4">
                    <Checkbox
                      checked={selectedRows.includes(item.id)}
                      onCheckedChange={() => handleSelectRow(item.id)}
                    />
                  </td>
                  <td className="px-4 text-[#1890FF] font-medium" style={{ fontSize: '13px' }}>
                    {item.issueNumber}
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>
                    <div className="line-clamp-1 max-w-[200px]" title={item.projectName}>
                      {item.projectName}
                    </div>
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentPosition}</td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.issueType}</td>
                  <td className="px-4">
                    <span
                      className={cn("px-2 py-1 rounded", getSeverityColor(item.severity))}
                      style={{ fontSize: '12px' }}
                    >
                      {item.severity}
                    </span>
                  </td>
                  <td className="px-4">
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(item.status)}
                      <span
                        className={cn("px-2 py-1 rounded", getStatusColor(item.status))}
                        style={{ fontSize: '12px' }}
                      >
                        {item.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.assignee}</td>
                  <td className="px-4 text-[#999999]" style={{ fontSize: '13px' }}>{item.createdTime}</td>
                  <td className="px-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-1 hover:bg-gray-100 rounded"
                        title="查看详情"
                        onClick={() => handleViewDetail(item)}
                      >
                        <Eye className="w-4 h-4 text-[#1890FF]" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded" title="编辑">
                        <Edit2 className="w-4 h-4 text-[#666666]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Statistics */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-4 text-[#666666]" style={{ fontSize: '14px' }}>
          <span>共找到 <span className="font-medium text-[#1A1A1A]">{mockIssueData.length}</span> 个问题</span>
          {selectedRows.length > 0 && (
            <span>已选中 <span className="font-medium text-[#1890FF]">{selectedRows.length}</span> 个问题</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={selectedRows.length === 0}
            className="border-[#E8E8E8]"
          >
            <Download className="w-4 h-4 mr-2" />
            导出选中
          </Button>
          <Button variant="outline" size="sm" className="border-[#E8E8E8]">
            <Download className="w-4 h-4 mr-2" />
            导出全部
          </Button>
        </div>
      </div>

      {/* Issue Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>问题详情</DialogTitle>
          </DialogHeader>
          {selectedIssue && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>问题编号</Label>
                  <div className="text-[#1890FF] font-medium mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.issueNumber}
                  </div>
                </div>
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>状态</Label>
                  <div className="mt-1">
                    <span className={cn("px-2 py-1 rounded", getStatusColor(selectedIssue.status))} style={{ fontSize: '12px' }}>
                      {selectedIssue.status}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-[#666666]" style={{ fontSize: '13px' }}>项目名称</Label>
                <div className="text-[#1A1A1A] mt-1" style={{ fontSize: '14px' }}>
                  {selectedIssue.projectName}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>产品编号</Label>
                  <div className="text-[#1A1A1A] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.productNumber}
                  </div>
                </div>
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>设备位号</Label>
                  <div className="text-[#1A1A1A] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.equipmentPosition}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>问题类型</Label>
                  <div className="text-[#1A1A1A] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.issueType}
                  </div>
                </div>
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>严重程度</Label>
                  <div className="mt-1">
                    <span className={cn("px-2 py-1 rounded", getSeverityColor(selectedIssue.severity))} style={{ fontSize: '12px' }}>
                      {selectedIssue.severity}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-[#666666]" style={{ fontSize: '13px' }}>问题描述</Label>
                <div className="text-[#1A1A1A] mt-1 p-3 bg-[#F5F7FA] rounded" style={{ fontSize: '14px' }}>
                  {selectedIssue.description}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>报告人</Label>
                  <div className="text-[#1A1A1A] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.reporter}
                  </div>
                </div>
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>处理人</Label>
                  <div className="text-[#1A1A1A] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.assignee}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>创建时间</Label>
                  <div className="text-[#999999] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.createdTime}
                  </div>
                </div>
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>更新时间</Label>
                  <div className="text-[#999999] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.updatedTime}
                  </div>
                </div>
              </div>

              {selectedIssue.resolvedTime && (
                <div>
                  <Label className="text-[#666666]" style={{ fontSize: '13px' }}>解决时间</Label>
                  <div className="text-[#52C41A] mt-1" style={{ fontSize: '14px' }}>
                    {selectedIssue.resolvedTime}
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailDialogOpen(false)}>
              关闭
            </Button>
            <Button className="bg-[#1E3A5F] hover:bg-[#2A4A6F]">
              编辑问题
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Issue Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>新建问题</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>项目名称 <span className="text-[#FF4D4F]">*</span></Label>
                <Input
                  value={newIssue.projectName}
                  onChange={(e) => setNewIssue({ ...newIssue, projectName: e.target.value })}
                  placeholder="请输入项目名称"
                  className="h-10 border-[#E8E8E8]"
                />
              </div>
              <div className="space-y-2">
                <Label>产品编号 <span className="text-[#FF4D4F]">*</span></Label>
                <Input
                  value={newIssue.productNumber}
                  onChange={(e) => setNewIssue({ ...newIssue, productNumber: e.target.value })}
                  placeholder="请输入产品编号"
                  className="h-10 border-[#E8E8E8]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>设备名称 <span className="text-[#FF4D4F]">*</span></Label>
                <Input
                  value={newIssue.equipmentName}
                  onChange={(e) => setNewIssue({ ...newIssue, equipmentName: e.target.value })}
                  placeholder="请输入设备名称"
                  className="h-10 border-[#E8E8E8]"
                />
              </div>
              <div className="space-y-2">
                <Label>设备位号 <span className="text-[#FF4D4F]">*</span></Label>
                <Input
                  value={newIssue.equipmentPosition}
                  onChange={(e) => setNewIssue({ ...newIssue, equipmentPosition: e.target.value })}
                  placeholder="请输入设备位号"
                  className="h-10 border-[#E8E8E8]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>问题类型 <span className="text-[#FF4D4F]">*</span></Label>
                <Select value={newIssue.issueType} onValueChange={(value: any) => setNewIssue({ ...newIssue, issueType: value })}>
                  <SelectTrigger className="h-10 border-[#E8E8E8]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="制造问题">制造问题</SelectItem>
                    <SelectItem value="现场泄漏问题">现场泄漏问题</SelectItem>
                    <SelectItem value="设计问题">设计问题</SelectItem>
                    <SelectItem value="质量问题">质量问题</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>严重程度 <span className="text-[#FF4D4F]">*</span></Label>
                <Select value={newIssue.severity} onValueChange={(value: any) => setNewIssue({ ...newIssue, severity: value })}>
                  <SelectTrigger className="h-10 border-[#E8E8E8]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="紧急">紧急</SelectItem>
                    <SelectItem value="重要">重要</SelectItem>
                    <SelectItem value="一般">一般</SelectItem>
                    <SelectItem value="轻微">轻微</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>处理人 <span className="text-[#FF4D4F]">*</span></Label>
              <Input
                value={newIssue.assignee}
                onChange={(e) => setNewIssue({ ...newIssue, assignee: e.target.value })}
                placeholder="请输入处理人姓名"
                className="h-10 border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label>问题描述 <span className="text-[#FF4D4F]">*</span></Label>
              <Textarea
                value={newIssue.description}
                onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                placeholder="请详细描述问题..."
                className="min-h-[120px] border-[#E8E8E8]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              取消
            </Button>
            <Button className="bg-[#1E3A5F] hover:bg-[#2A4A6F]" onClick={handleCreateIssue}>
              创建问题
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

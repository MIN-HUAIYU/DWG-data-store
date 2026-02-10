import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Progress } from "@/app/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Search, Filter, Download, Eye, Edit2, Trash2, Clock, CheckCircle, AlertTriangle, Package } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface ProjectData {
  id: number;
  projectName: string;
  customerName: string;
  productNumber: string;
  equipmentType: string;
  equipmentCount: number;
  contractAmount: number;
  status: "设计中" | "制造中" | "已完成" | "已交付";
  progress: number;
  startDate: string;
  expectedEndDate: string;
  actualEndDate?: string;
  projectManager: string;
  designer: string;
  manufacturingIssues: number;
  fieldIssues: number;
  createdTime: string;
}

const mockProjectData: ProjectData[] = [
  {
    id: 1,
    projectName: "中石化炼化一体化项目-板式换热器改造工程",
    customerName: "中国石化集团有限公司",
    productNumber: "LP-2025-001",
    equipmentType: "焊接板式换热器",
    equipmentCount: 8,
    contractAmount: 3500000,
    status: "已完成",
    progress: 100,
    startDate: "2024-12-01",
    expectedEndDate: "2025-01-15",
    actualEndDate: "2025-01-15",
    projectManager: "王五",
    designer: "张三",
    manufacturingIssues: 0,
    fieldIssues: 0,
    createdTime: "2024-12-01 09:00",
  },
  {
    id: 2,
    projectName: "华能电厂冷却系统升级项目",
    customerName: "华能国际电力股份有限公司",
    productNumber: "LP-2025-002",
    equipmentType: "可拆板式换热器",
    equipmentCount: 12,
    contractAmount: 4200000,
    status: "制造中",
    progress: 65,
    startDate: "2024-12-10",
    expectedEndDate: "2025-03-30",
    projectManager: "李四",
    designer: "李四",
    manufacturingIssues: 2,
    fieldIssues: 1,
    createdTime: "2024-12-10 14:30",
  },
  {
    id: 3,
    projectName: "青岛啤酒厂发酵罐温控系统",
    customerName: "青岛啤酒股份有限公司",
    productNumber: "LP-2025-003",
    equipmentType: "板式蒸发器",
    equipmentCount: 6,
    contractAmount: 1800000,
    status: "设计中",
    progress: 45,
    startDate: "2025-01-05",
    expectedEndDate: "2025-02-20",
    projectManager: "张三",
    designer: "王五",
    manufacturingIssues: 1,
    fieldIssues: 0,
    createdTime: "2025-01-05 10:15",
  },
  {
    id: 4,
    projectName: "万华化学反应釜系统改造项目",
    customerName: "万华化学集团股份有限公司",
    productNumber: "LP-2025-004",
    equipmentType: "反应釜",
    equipmentCount: 4,
    contractAmount: 5600000,
    status: "已交付",
    progress: 100,
    startDate: "2024-10-15",
    expectedEndDate: "2024-12-28",
    actualEndDate: "2024-12-28",
    projectManager: "赵六",
    designer: "赵六",
    manufacturingIssues: 0,
    fieldIssues: 0,
    createdTime: "2024-10-15 11:20",
  },
  {
    id: 5,
    projectName: "中海油海上平台换热设备维护",
    customerName: "中国海洋石油集团有限公司",
    productNumber: "LP-2025-005",
    equipmentType: "管壳式换热器",
    equipmentCount: 15,
    contractAmount: 8900000,
    status: "制造中",
    progress: 55,
    startDate: "2024-12-20",
    expectedEndDate: "2025-04-15",
    projectManager: "王五",
    designer: "张三",
    manufacturingIssues: 3,
    fieldIssues: 2,
    createdTime: "2024-12-20 09:30",
  },
  {
    id: 6,
    projectName: "上海石化储罐区扩建工程",
    customerName: "中国石化上海石油化工股份有限公司",
    productNumber: "LP-2025-006",
    equipmentType: "储罐",
    equipmentCount: 5,
    contractAmount: 3200000,
    status: "制造中",
    progress: 40,
    startDate: "2025-01-02",
    expectedEndDate: "2025-03-10",
    projectManager: "李四",
    designer: "王五",
    manufacturingIssues: 0,
    fieldIssues: 1,
    createdTime: "2025-01-02 15:00",
  },
  {
    id: 7,
    projectName: "宝钢制冷系统优化项目",
    customerName: "宝山钢铁股份有限公司",
    productNumber: "LP-2024-128",
    equipmentType: "板式冷凝器",
    equipmentCount: 10,
    contractAmount: 2800000,
    status: "已交付",
    progress: 100,
    startDate: "2024-10-01",
    expectedEndDate: "2024-12-20",
    actualEndDate: "2024-12-20",
    projectManager: "张三",
    designer: "李四",
    manufacturingIssues: 0,
    fieldIssues: 0,
    createdTime: "2024-10-01 13:45",
  },
];

export function ProjectManagementPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    projectName: "",
    customerName: "",
    status: "",
    projectManager: "",
  });

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const handleSelectRow = (id: number) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === filteredData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredData.map(item => item.id));
    }
  };

  const handleViewDetail = (project: ProjectData) => {
    setSelectedProject(project);
    setDetailDialogOpen(true);
  };

  // Filter data by tab
  const filteredData = mockProjectData.filter(project => {
    if (activeTab === "all") return true;
    if (activeTab === "design") return project.status === "设计中";
    if (activeTab === "manufacturing") return project.status === "制造中";
    if (activeTab === "completed") return project.status === "已完成" || project.status === "已交付";
    return true;
  });

  // Statistics
  const totalProjects = mockProjectData.length;
  const designingProjects = mockProjectData.filter(p => p.status === "设计中").length;
  const manufacturingProjects = mockProjectData.filter(p => p.status === "制造中").length;
  const completedProjects = mockProjectData.filter(p => p.status === "已完成" || p.status === "已交付").length;
  const totalAmount = mockProjectData.reduce((sum, p) => sum + p.contractAmount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "设计中": return "text-[#1890FF] bg-[#E6F7FF]";
      case "制造中": return "text-[#FA8C16] bg-[#FFF7E6]";
      case "已完成": return "text-[#52C41A] bg-[#F6FFED]";
      case "已交付": return "text-[#52C41A] bg-[#F6FFED]";
      default: return "text-[#666666] bg-[#F5F5F5]";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "设计中": return <Edit2 className="w-3.5 h-3.5" />;
      case "制造中": return <Clock className="w-3.5 h-3.5" />;
      case "已完成": return <CheckCircle className="w-3.5 h-3.5" />;
      case "已交付": return <Package className="w-3.5 h-3.5" />;
      default: return null;
    }
  };

  return (
    <div className="p-5">
      <h1 className="font-bold text-[#1A1A1A] mb-5" style={{ fontSize: '20px' }}>
        项目管理
      </h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-5 gap-4 mb-5">
        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <Package className="w-5 h-5 text-[#666666]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>项目总数</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '24px' }}>{totalProjects}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <Edit2 className="w-5 h-5 text-[#1890FF]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>设计中</div>
          <div className="text-[#1890FF] font-bold" style={{ fontSize: '24px' }}>{designingProjects}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-5 h-5 text-[#FA8C16]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>制造中</div>
          <div className="text-[#FA8C16] font-bold" style={{ fontSize: '24px' }}>{manufacturingProjects}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-5 h-5 text-[#52C41A]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>已完成</div>
          <div className="text-[#52C41A] font-bold" style={{ fontSize: '24px' }}>{completedProjects}</div>
        </div>

        <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>合同总额</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '20px' }}>
            {(totalAmount / 10000).toFixed(0)}万
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#F5F7FA] rounded-lg p-4 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-[#666666]" />
          <span className="text-[#1A1A1A] font-medium" style={{ fontSize: '14px' }}>筛选条件</span>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-3">
          <Input
            placeholder="项目名称"
            value={filters.projectName}
            onChange={(e: any) => setFilters({ ...filters, projectName: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Input
            placeholder="客户名称"
            value={filters.customerName}
            onChange={(e: any) => setFilters({ ...filters, customerName: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Select value={filters.status} onValueChange={(value: any) => setFilters({ ...filters, status: value })}>
            <SelectTrigger className="h-9 bg-white border-[#E8E8E8]">
              <SelectValue placeholder="项目状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="设计中">设计中</SelectItem>
              <SelectItem value="制造中">制造中</SelectItem>
              <SelectItem value="已完成">已完成</SelectItem>
              <SelectItem value="已交付">已交付</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="项目经理"
            value={filters.projectManager}
            onChange={(e: any) => setFilters({ ...filters, projectManager: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white h-9 px-4">
            <Search className="w-4 h-4 mr-2" />
            搜索
          </Button>
          <Button variant="outline" className="h-9 px-3 border-[#E8E8E8]">
            重置
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-5">
        <TabsList className="bg-white border border-[#E8E8E8]">
          <TabsTrigger value="all">全部项目</TabsTrigger>
          <TabsTrigger value="design">设计中</TabsTrigger>
          <TabsTrigger value="manufacturing">制造中</TabsTrigger>
          <TabsTrigger value="completed">已完成</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Projects Table */}
      <div className="bg-white rounded-lg overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F7FA] border-b border-[#E8E8E8]">
                <th className="px-4 py-3 text-left" style={{ fontSize: '13px', width: '48px' }}>
                  <Checkbox
                    checked={selectedRows.length === filteredData.length}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>项目名称</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>客户名称</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>产品编号</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>设备数量</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>合同金额</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>状态</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>进度</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>项目经理</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>预计完成</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr
                  key={item.id}
                  className={cn(
                    "border-b border-[#E8E8E8] transition-colors hover:bg-[#FAFBFC]",
                    selectedRows.includes(item.id) && "bg-[#E6F7FF]",
                    index % 2 === 1 && !selectedRows.includes(item.id) && "bg-[#FAFBFC]"
                  )}
                  style={{ height: '56px' }}
                >
                  <td className="px-4">
                    <Checkbox
                      checked={selectedRows.includes(item.id)}
                      onCheckedChange={() => handleSelectRow(item.id)}
                    />
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>
                    <div className="line-clamp-1 max-w-[200px]" title={item.projectName}>
                      {item.projectName}
                    </div>
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>
                    <div className="line-clamp-1 max-w-[150px]" title={item.customerName}>
                      {item.customerName}
                    </div>
                  </td>
                  <td className="px-4 text-[#1890FF] font-medium" style={{ fontSize: '13px' }}>{item.productNumber}</td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentCount} 台/套</td>
                  <td className="px-4 text-[#1A1A1A] font-medium" style={{ fontSize: '13px' }}>
                    ¥{(item.contractAmount / 10000).toFixed(1)}万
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
                  <td className="px-4">
                    <div className="w-24">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[#1A1A1A]" style={{ fontSize: '12px' }}>{item.progress}%</span>
                      </div>
                      <Progress value={item.progress} className="h-1.5" />
                    </div>
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.projectManager}</td>
                  <td className="px-4 text-[#666666]" style={{ fontSize: '13px' }}>{item.expectedEndDate}</td>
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
                      <button className="p-1 hover:bg-gray-100 rounded" title="删除">
                        <Trash2 className="w-4 h-4 text-[#FF4D4F]" />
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
          <span>共找到 <span className="font-medium text-[#1A1A1A]">{filteredData.length}</span> 个项目</span>
          {selectedRows.length > 0 && (
            <span>已选中 <span className="font-medium text-[#1890FF]">{selectedRows.length}</span> 个项目</span>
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

      {/* Project Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>项目详情</DialogTitle>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-5">
              {/* Basic Info */}
              <div className="border-b border-[#E8E8E8] pb-4">
                <h3 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '15px' }}>基本信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>项目名称</div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{selectedProject.projectName}</div>
                  </div>
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>产品编号</div>
                    <div className="text-[#1890FF] font-medium" style={{ fontSize: '14px' }}>{selectedProject.productNumber}</div>
                  </div>
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>客户名称</div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{selectedProject.customerName}</div>
                  </div>
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>设备类型</div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{selectedProject.equipmentType}</div>
                  </div>
                </div>
              </div>

              {/* Project Progress */}
              <div className="border-b border-[#E8E8E8] pb-4">
                <h3 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '15px' }}>项目进度</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>整体进度</span>
                      <span className="text-[#1890FF] font-medium" style={{ fontSize: '16px' }}>{selectedProject.progress}%</span>
                    </div>
                    <Progress value={selectedProject.progress} className="h-2" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(selectedProject.status)}
                      <span className={cn("px-2 py-1 rounded", getStatusColor(selectedProject.status))} style={{ fontSize: '12px' }}>
                        {selectedProject.status}
                      </span>
                    </div>
                    <div>
                      <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>开始时间</div>
                      <div className="text-[#1A1A1A]" style={{ fontSize: '13px' }}>{selectedProject.startDate}</div>
                    </div>
                    <div>
                      <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>预计完成</div>
                      <div className="text-[#1A1A1A]" style={{ fontSize: '13px' }}>{selectedProject.expectedEndDate}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team & Resources */}
              <div className="border-b border-[#E8E8E8] pb-4">
                <h3 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '15px' }}>团队与资源</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>项目经理</div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{selectedProject.projectManager}</div>
                  </div>
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>设计师</div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{selectedProject.designer}</div>
                  </div>
                  <div>
                    <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>设备数量</div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: '14px' }}>{selectedProject.equipmentCount} 台/套</div>
                  </div>
                </div>
              </div>

              {/* Financial Info */}
              <div className="border-b border-[#E8E8E8] pb-4">
                <h3 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '15px' }}>财务信息</h3>
                <div>
                  <div className="text-[#666666] mb-1" style={{ fontSize: '12px' }}>合同金额</div>
                  <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '20px' }}>
                    ¥{(selectedProject.contractAmount / 10000).toFixed(2)} 万元
                  </div>
                </div>
              </div>

              {/* Issues Summary */}
              <div>
                <h3 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '15px' }}>问题统计</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-[#FFF7E6] rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-[#FA8C16]" style={{ fontSize: '13px' }}>制造问题</span>
                      <span className="px-2 py-0.5 bg-[#FA8C16] text-white rounded" style={{ fontSize: '12px' }}>
                        {selectedProject.manufacturingIssues}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-[#FFF1F0] rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-[#FF4D4F]" style={{ fontSize: '13px' }}>现场问题</span>
                      <span className="px-2 py-0.5 bg-[#FF4D4F] text-white rounded" style={{ fontSize: '12px' }}>
                        {selectedProject.fieldIssues}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

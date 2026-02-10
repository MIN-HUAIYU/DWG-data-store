import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Label } from "@/app/components/ui/label";
import { Calendar, Download, FileSpreadsheet, FileText, TrendingUp, Package, Users, DollarSign } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface PerformanceData {
  id: number;
  projectName: string;
  customerName: string;
  productNumber: string;
  equipmentType: string;
  equipmentCount: number;
  contractAmount: number;
  completionDate: string;
  designer: string;
  status: "已完成" | "进行中";
}

const mockPerformanceData: PerformanceData[] = [
  {
    id: 1,
    projectName: "中石化炼化一体化项目-板式换热器改造工程",
    customerName: "中国石化集团有限公司",
    productNumber: "LP-2025-001",
    equipmentType: "焊接板式换热器",
    equipmentCount: 8,
    contractAmount: 3500000,
    completionDate: "2025-01-15",
    designer: "张三",
    status: "已完成",
  },
  {
    id: 2,
    projectName: "华能电厂冷却系统升级项目",
    customerName: "华能国际电力股份有限公司",
    productNumber: "LP-2025-002",
    equipmentType: "可拆板式换热器",
    equipmentCount: 12,
    contractAmount: 4200000,
    completionDate: "2025-03-30",
    designer: "李四",
    status: "进行中",
  },
  {
    id: 3,
    projectName: "青岛啤酒厂发酵罐温控系统",
    customerName: "青岛啤酒股份有限公司",
    productNumber: "LP-2025-003",
    equipmentType: "板式蒸发器",
    equipmentCount: 6,
    contractAmount: 1800000,
    completionDate: "2025-02-20",
    designer: "王五",
    status: "进行中",
  },
  {
    id: 4,
    projectName: "万华化学反应釜系统改造项目",
    customerName: "万华化学集团股份有限公司",
    productNumber: "LP-2025-004",
    equipmentType: "反应釜",
    equipmentCount: 4,
    contractAmount: 5600000,
    completionDate: "2024-12-28",
    designer: "赵六",
    status: "已完成",
  },
  {
    id: 5,
    projectName: "中海油海上平台换热设备维护",
    customerName: "中国海洋石油集团有限公司",
    productNumber: "LP-2025-005",
    equipmentType: "管壳式换热器",
    equipmentCount: 15,
    contractAmount: 8900000,
    completionDate: "2025-04-15",
    designer: "张三",
    status: "进行中",
  },
  {
    id: 6,
    projectName: "宝钢制冷系统优化项目",
    customerName: "宝山钢铁股份有限公司",
    productNumber: "LP-2024-128",
    equipmentType: "板式冷凝器",
    equipmentCount: 10,
    contractAmount: 2800000,
    completionDate: "2024-12-20",
    designer: "李四",
    status: "已完成",
  },
  {
    id: 7,
    projectName: "扬子石化精馏塔设备更新",
    customerName: "扬子石油化工有限责任公司",
    productNumber: "LP-2024-125",
    equipmentType: "塔器",
    equipmentCount: 3,
    contractAmount: 6700000,
    completionDate: "2024-11-15",
    designer: "王五",
    status: "已完成",
  },
];

export function PerformanceExportPage() {
  const [filters, setFilters] = useState({
    startDate: "2024-01-01",
    endDate: "2025-12-31",
    equipmentType: "",
    status: "",
    designer: "",
    customerName: "",
  });

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [exportFormat, setExportFormat] = useState("excel");
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeSummary, setIncludeSummary] = useState(true);

  const handleSelectRow = (id: number) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === mockPerformanceData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(mockPerformanceData.map(item => item.id));
    }
  };

  // Calculate statistics
  const selectedData = mockPerformanceData.filter(item => 
    selectedRows.length > 0 ? selectedRows.includes(item.id) : true
  );

  const totalProjects = selectedData.length;
  const completedProjects = selectedData.filter(item => item.status === "已完成").length;
  const totalEquipment = selectedData.reduce((sum, item) => sum + item.equipmentCount, 0);
  const totalAmount = selectedData.reduce((sum, item) => sum + item.contractAmount, 0);

  const handleExport = () => {
    console.log("导出数据:", {
      format: exportFormat,
      includeCharts,
      includeSummary,
      selectedRows: selectedRows.length > 0 ? selectedRows : "全部",
    });
    alert(`正在导出 ${totalProjects} 个项目的业绩数据...`);
  };

  return (
    <div className="p-5">
      <h1 className="font-bold text-[#1A1A1A] mb-5" style={{ fontSize: '20px' }}>
        业绩导出
      </h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-5 mb-5">
        <div className="bg-white rounded-xl p-5" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#E3F0FF] flex items-center justify-center">
              <Package className="w-5 h-5 text-[#1890FF]" />
            </div>
            <TrendingUp className="w-4 h-4 text-[#52C41A]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>项目总数</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '24px' }}>{totalProjects}</div>
          <div className="text-[#52C41A] mt-2" style={{ fontSize: '12px' }}>
            已完成 {completedProjects} 个
          </div>
        </div>

        <div className="bg-white rounded-xl p-5" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#FFF7E6] flex items-center justify-center">
              <Users className="w-5 h-5 text-[#FA8C16]" />
            </div>
            <TrendingUp className="w-4 h-4 text-[#52C41A]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>设备总数</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '24px' }}>{totalEquipment}</div>
          <div className="text-[#666666] mt-2" style={{ fontSize: '12px' }}>
            台/套
          </div>
        </div>

        <div className="bg-white rounded-xl p-5" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#F0FAF0] flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#52C41A]" />
            </div>
            <TrendingUp className="w-4 h-4 text-[#52C41A]" />
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>合同总额</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '24px' }}>
            {(totalAmount / 10000).toFixed(0)}
          </div>
          <div className="text-[#666666] mt-2" style={{ fontSize: '12px' }}>
            万元
          </div>
        </div>

        <div className="bg-white rounded-xl p-5" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#FFF1F0] flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-[#FF4D4F]" />
            </div>
          </div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '13px' }}>待导出项目</div>
          <div className="text-[#1A1A1A] font-bold" style={{ fontSize: '24px' }}>
            {selectedRows.length > 0 ? selectedRows.length : totalProjects}
          </div>
          <div className="text-[#666666] mt-2" style={{ fontSize: '12px' }}>
            已选中
          </div>
        </div>
      </div>

      {/* Filter and Export Options */}
      <div className="bg-white rounded-xl p-5 mb-5" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
        <h2 className="font-medium text-[#1A1A1A] mb-4" style={{ fontSize: '16px' }}>
          筛选条件
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label style={{ fontSize: '14px' }}>开始日期</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                className="h-10 pl-10 border-[#E8E8E8]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label style={{ fontSize: '14px' }}>结束日期</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                className="h-10 pl-10 border-[#E8E8E8]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label style={{ fontSize: '14px' }}>设备类型</Label>
            <Select value={filters.equipmentType} onValueChange={(value) => setFilters({ ...filters, equipmentType: value })}>
              <SelectTrigger className="h-10 border-[#E8E8E8]">
                <SelectValue placeholder="全部类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类型</SelectItem>
                <SelectItem value="焊接板式换热器">焊接板式换热器</SelectItem>
                <SelectItem value="可拆板式换热器">可拆板式换热器</SelectItem>
                <SelectItem value="板式蒸发器">板式蒸发器</SelectItem>
                <SelectItem value="反应釜">反应釜</SelectItem>
                <SelectItem value="管壳式换热器">管壳式换热器</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="space-y-2">
            <Label style={{ fontSize: '14px' }}>项目状态</Label>
            <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
              <SelectTrigger className="h-10 border-[#E8E8E8]">
                <SelectValue placeholder="全部状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="已完成">已完成</SelectItem>
                <SelectItem value="进行中">进行中</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label style={{ fontSize: '14px' }}>设计人</Label>
            <Input
              placeholder="输入设计人姓名"
              value={filters.designer}
              onChange={(e) => setFilters({ ...filters, designer: e.target.value })}
              className="h-10 border-[#E8E8E8]"
            />
          </div>

          <div className="space-y-2">
            <Label style={{ fontSize: '14px' }}>客户名称</Label>
            <Input
              placeholder="输入客户名称"
              value={filters.customerName}
              onChange={(e) => setFilters({ ...filters, customerName: e.target.value })}
              className="h-10 border-[#E8E8E8]"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#E8E8E8]">
          <h3 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '14px' }}>
            导出选项
          </h3>

          <div className="grid grid-cols-3 gap-6 mb-4">
            <div className="space-y-2">
              <Label style={{ fontSize: '14px' }}>导出格式</Label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger className="h-10 border-[#E8E8E8]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excel">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-[#52C41A]" />
                      <span>Excel 表格 (.xlsx)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="pdf">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#FF4D4F]" />
                      <span>PDF 文档 (.pdf)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="csv">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#1890FF]" />
                      <span>CSV 文件 (.csv)</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label style={{ fontSize: '14px' }}>包含内容</Label>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="includeCharts"
                  checked={includeCharts}
                  onCheckedChange={(checked) => setIncludeCharts(checked as boolean)}
                />
                <label htmlFor="includeCharts" className="text-[#666666] cursor-pointer" style={{ fontSize: '13px' }}>
                  包含统计图表
                </label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="includeSummary"
                  checked={includeSummary}
                  onCheckedChange={(checked) => setIncludeSummary(checked as boolean)}
                />
                <label htmlFor="includeSummary" className="text-[#666666] cursor-pointer" style={{ fontSize: '13px' }}>
                  包含汇总统计
                </label>
              </div>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleExport}
                className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white h-10 px-6 w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                立即导出
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
        <div className="px-5 py-4 border-b border-[#E8E8E8] flex items-center justify-between">
          <h2 className="font-medium text-[#1A1A1A]" style={{ fontSize: '16px' }}>
            业绩数据预览
          </h2>
          <span className="text-[#666666]" style={{ fontSize: '13px' }}>
            {selectedRows.length > 0 
              ? `已选中 ${selectedRows.length} 条记录` 
              : `共 ${mockPerformanceData.length} 条记录`
            }
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F7FA] border-b border-[#E8E8E8]">
                <th className="px-4 py-3 text-left" style={{ fontSize: '13px', width: '48px' }}>
                  <Checkbox
                    checked={selectedRows.length === mockPerformanceData.length}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>项目名称</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>客户名称</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>产品编号</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>设备类型</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>设备数量</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>合同金额</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>完成日期</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>设计人</th>
                <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px' }}>状态</th>
              </tr>
            </thead>
            <tbody>
              {mockPerformanceData.map((item, index) => (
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
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>
                    <div className="line-clamp-1 max-w-[300px]" title={item.projectName}>
                      {item.projectName}
                    </div>
                  </td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.customerName}</td>
                  <td className="px-4 text-[#1890FF]" style={{ fontSize: '13px' }}>{item.productNumber}</td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentType}</td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentCount} 台/套</td>
                  <td className="px-4 text-[#1A1A1A] font-medium" style={{ fontSize: '13px' }}>
                    ¥{(item.contractAmount / 10000).toFixed(2)}万
                  </td>
                  <td className="px-4 text-[#666666]" style={{ fontSize: '13px' }}>{item.completionDate}</td>
                  <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.designer}</td>
                  <td className="px-4">
                    <span
                      className={cn(
                        "px-2 py-1 rounded",
                        item.status === "已完成" 
                          ? "bg-[#F0FAF0] text-[#52C41A]" 
                          : "bg-[#FFF7E6] text-[#FA8C16]"
                      )}
                      style={{ fontSize: '12px' }}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

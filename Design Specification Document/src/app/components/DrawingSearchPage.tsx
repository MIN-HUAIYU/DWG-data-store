import { useState, Fragment, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Checkbox } from "@/app/components/ui/checkbox";
import { DrawingCard } from "@/app/components/DrawingCard";
import { SearchDialog } from "@/app/components/SearchDialog";
import { Search, RotateCcw, Download, Eye, Edit2, Trash2, ChevronDown, ChevronRight, Grid3x3, List } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface DrawingData {
  id: number;
  equipmentName: string;
  equipmentPosition: string;
  equipmentType: string;
  equipmentModel: string;
  drawingNumber: string;
  projectName: string;
  productNumber: string;
  designPressure: string;
  designTemperature: string;
  designer: string;
  reviewer: string;
  approver: string;
  vesselCategory: string;
  equipmentCount: number;
  maintenanceRecord: string;
  createdTime: string;
  manufacturingIssues: number;
  fieldIssues: number;
}

const mockDrawingData: DrawingData[] = [
  {
    id: 1,
    equipmentName: "板式换热器",
    equipmentPosition: "E-101",
    equipmentType: "焊接板式换热器",
    equipmentModel: "PHE-500",
    drawingNumber: "DWG-2025-001",
    projectName: "中石化炼化一体化项目-板式换热器改造工程",
    productNumber: "LP-2025-001",
    designPressure: "2.5",
    designTemperature: "150",
    designer: "张三",
    reviewer: "李四",
    approver: "王五",
    vesselCategory: "第一类压力容器",
    equipmentCount: 2,
    maintenanceRecord: "正常",
    createdTime: "2025-01-15 14:30",
    manufacturingIssues: 0,
    fieldIssues: 0,
  },
  {
    id: 2,
    equipmentName: "板式换热器",
    equipmentPosition: "E-102",
    equipmentType: "可拆板式换热器",
    equipmentModel: "PHE-800",
    drawingNumber: "DWG-2025-002",
    projectName: "华能电厂冷却系统升级项目",
    productNumber: "LP-2025-002",
    designPressure: "1.6",
    designTemperature: "120",
    designer: "李四",
    reviewer: "王五",
    approver: "赵六",
    vesselCategory: "第二类压力容器",
    equipmentCount: 3,
    maintenanceRecord: "待维护",
    createdTime: "2025-01-14 10:20",
    manufacturingIssues: 2,
    fieldIssues: 1,
  },
  {
    id: 3,
    equipmentName: "蒸发器",
    equipmentPosition: "E-201",
    equipmentType: "板式蒸发器",
    equipmentModel: "EVP-300",
    drawingNumber: "DWG-2025-003",
    projectName: "青岛啤酒厂发酵罐温控系统",
    productNumber: "LP-2025-003",
    designPressure: "0.8",
    designTemperature: "80",
    designer: "王五",
    reviewer: "张三",
    approver: "李四",
    vesselCategory: "第一类压力容器",
    equipmentCount: 1,
    maintenanceRecord: "正常",
    createdTime: "2025-01-13 16:45",
    manufacturingIssues: 1,
    fieldIssues: 0,
  },
  {
    id: 4,
    equipmentName: "反应釜",
    equipmentPosition: "R-301",
    equipmentType: "反应釜",
    equipmentModel: "RCT-1000",
    drawingNumber: "DWG-2025-004",
    projectName: "万华化学反应釜系统改造项目",
    productNumber: "LP-2025-004",
    designPressure: "3.2",
    designTemperature: "200",
    designer: "赵六",
    reviewer: "张三",
    approver: "李四",
    vesselCategory: "第三类压力容器",
    equipmentCount: 1,
    maintenanceRecord: "正常",
    createdTime: "2025-01-12 09:15",
    manufacturingIssues: 0,
    fieldIssues: 0,
  },
  {
    id: 5,
    equipmentName: "管壳式换热器",
    equipmentPosition: "E-401",
    equipmentType: "管壳式换热器",
    equipmentModel: "SHE-600",
    drawingNumber: "DWG-2025-005",
    projectName: "中海油海上平台换热设备维护",
    productNumber: "LP-2025-005",
    designPressure: "4.0",
    designTemperature: "180",
    designer: "张三",
    reviewer: "李四",
    approver: "王五",
    vesselCategory: "第三类压力容器",
    equipmentCount: 4,
    maintenanceRecord: "需检修",
    createdTime: "2025-01-11 13:20",
    manufacturingIssues: 3,
    fieldIssues: 2,
  },
];

export function DrawingSearchPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialEquipmentName = searchParams.get("equipmentName") || "";

  const [filters, setFilters] = useState({
    projectName: "",
    equipmentType: "",
    equipmentModel: "",
    drawingNumber: initialQuery,
    productNumber: "",
    equipmentPosition: initialEquipmentName,
    pressureMin: "",
    pressureMax: "",
    temperatureMin: "",
    temperatureMax: "",
    material: "",
    designer: "",
    approver: "",
    vesselCategory: "",
  });

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [expandedRows, setExpandedRows] = useState<number[]>([]);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  // Filter logic
  const filteredData = mockDrawingData.filter(item => {
    if (filters.projectName && !item.projectName.includes(filters.projectName)) return false;
    if (filters.equipmentType && filters.equipmentType !== "all" && item.equipmentType !== filters.equipmentType) return false;
    if (filters.equipmentModel && !item.equipmentModel.includes(filters.equipmentModel)) return false;
    if (filters.drawingNumber && !item.drawingNumber.includes(filters.drawingNumber)) return false;
    if (filters.productNumber && !item.productNumber.includes(filters.productNumber)) return false;
    if (filters.equipmentPosition && !item.equipmentPosition.includes(filters.equipmentPosition)) return false;
    
    if (filters.pressureMin && parseFloat(item.designPressure) < parseFloat(filters.pressureMin)) return false;
    if (filters.pressureMax && parseFloat(item.designPressure) > parseFloat(filters.pressureMax)) return false;
    if (filters.temperatureMin && parseFloat(item.designTemperature) < parseFloat(filters.temperatureMin)) return false;
    if (filters.temperatureMax && parseFloat(item.designTemperature) > parseFloat(filters.temperatureMax)) return false;
    
    if (filters.designer && !item.designer.includes(filters.designer)) return false;
    if (filters.approver && !item.approver.includes(filters.approver)) return false;
    if (filters.vesselCategory && filters.vesselCategory !== "all" && item.vesselCategory !== filters.vesselCategory) return false;
    
    return true;
  });

  const handleSelectRow = (id: number) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === filteredData.length && filteredData.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredData.map(item => item.id));
    }
  };

  const handleExpandRow = (id: number) => {
    setExpandedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setFilters({
      projectName: "",
      equipmentType: "",
      equipmentModel: "",
      drawingNumber: "",
      productNumber: "",
      equipmentPosition: "",
      pressureMin: "",
      pressureMax: "",
      temperatureMin: "",
      temperatureMax: "",
      material: "",
      designer: "",
      approver: "",
      vesselCategory: "",
    });
    // Clear URL params on reset
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("q");
    newParams.delete("equipmentName");
    // Use replace to avoid cluttering history
    window.history.replaceState(null, "", window.location.pathname);
  };

  // Sync filters with URL params
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      drawingNumber: initialQuery || prev.drawingNumber,
      equipmentPosition: initialEquipmentName || prev.equipmentPosition
    }));
  }, [initialQuery, initialEquipmentName]);

  return (
    <div className="p-5">
      <h1 className="font-bold text-[#1A1A1A] mb-5" style={{ fontSize: '20px' }}>
        图库检索
      </h1>

      {/* Filter Bar */}
      <div className="bg-[#F5F7FA] rounded-lg p-4 mb-5">
        <div className="grid grid-cols-4 gap-3 mb-3">
          <Input
            placeholder="项目名称"
            value={filters.projectName}
            onChange={(e: any) => setFilters({ ...filters, projectName: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />
          
          <Select value={filters.equipmentType} onValueChange={(value: any) => setFilters({ ...filters, equipmentType: value })}>
            <SelectTrigger className="h-9 bg-white border-[#E8E8E8]">
              <SelectValue placeholder="全部类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类型</SelectItem>
              <SelectItem value="焊接板式换热器">焊接板式换热器</SelectItem>
              <SelectItem value="可拆板式换热器">可拆板式换热器</SelectItem>
              <SelectItem value="板式蒸发器">板式蒸发器</SelectItem>
              <SelectItem value="板式冷凝器">板式冷凝器</SelectItem>
              <SelectItem value="管壳式换热器">管壳式换热器</SelectItem>
              <SelectItem value="反应釜">反应釜</SelectItem>
              <SelectItem value="储罐">储罐</SelectItem>
              <SelectItem value="塔器">塔器</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="设备型号"
            value={filters.equipmentModel}
            onChange={(e: any) => setFilters({ ...filters, equipmentModel: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Input
            placeholder="图号"
            value={filters.drawingNumber}
            onChange={(e: any) => setFilters({ ...filters, drawingNumber: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />
        </div>

        <div className="grid grid-cols-4 gap-3 mb-3">
          <Input
            placeholder="产品编号"
            value={filters.productNumber}
            onChange={(e: any) => setFilters({ ...filters, productNumber: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Input
            placeholder="设备位号"
            value={filters.equipmentPosition}
            onChange={(e: any) => setFilters({ ...filters, equipmentPosition: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <div className="flex gap-2">
            <Input
              placeholder="压力(MPa)最小"
              value={filters.pressureMin}
              onChange={(e: any) => setFilters({ ...filters, pressureMin: e.target.value })}
              className="h-9 bg-white border-[#E8E8E8]"
            />
            <Input
              placeholder="最大"
              value={filters.pressureMax}
              onChange={(e: any) => setFilters({ ...filters, pressureMax: e.target.value })}
              className="h-9 bg-white border-[#E8E8E8]"
            />
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="温度(℃)最小"
              value={filters.temperatureMin}
              onChange={(e: any) => setFilters({ ...filters, temperatureMin: e.target.value })}
              className="h-9 bg-white border-[#E8E8E8]"
            />
            <Input
              placeholder="最大"
              value={filters.temperatureMax}
              onChange={(e: any) => setFilters({ ...filters, temperatureMax: e.target.value })}
              className="h-9 bg-white border-[#E8E8E8]"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Input
            placeholder="主要材质"
            value={filters.material}
            onChange={(e: any) => setFilters({ ...filters, material: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Input
            placeholder="设计人"
            value={filters.designer}
            onChange={(e: any) => setFilters({ ...filters, designer: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Input
            placeholder="审核人"
            value={filters.approver}
            onChange={(e: any) => setFilters({ ...filters, approver: e.target.value })}
            className="h-9 bg-white border-[#E8E8E8]"
          />

          <Select value={filters.vesselCategory} onValueChange={(value: any) => setFilters({ ...filters, vesselCategory: value })}>
            <SelectTrigger className="h-9 bg-white border-[#E8E8E8]">
              <SelectValue placeholder="容器类别" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类别</SelectItem>
              <SelectItem value="第一类压力容器">第一类压力容器</SelectItem>
              <SelectItem value="第二类压力容器">第二类压力容器</SelectItem>
              <SelectItem value="第三类压力容器">第三类压力容器</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <Button className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white h-9 px-4">
            <Search className="w-4 h-4 mr-2" />
            筛选
          </Button>
          <Button variant="outline" className="h-9 px-3 border-[#E8E8E8]" onClick={handleReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            重置
          </Button>
          <Button variant="outline" className="h-9 px-3 border-[#E8E8E8]">
            保存为模板
          </Button>
          <Button variant="outline" className="h-9 px-3 border-[#E8E8E8]">
            加载模板
          </Button>
        </div>
      </div>

      {/* Data Display - Table or Card View */}
      {viewMode === "table" ? (
        <div className="bg-white rounded-lg overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)' }}>
          {/* Table Header */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F5F7FA] border-b border-[#E8E8E8]">
                  <th className="px-4 py-3 text-left" style={{ fontSize: '13px', width: '48px' }}>
                    <Checkbox
                      checked={selectedRows.length === mockDrawingData.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '40px' }}></th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '120px' }}>设备名称</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '100px' }}>设备位号</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '140px' }}>设备类型</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '100px' }}>设备型号</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '120px' }}>图号</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '200px' }}>项目名称</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '120px' }}>产品编号</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '80px' }}>设计压力</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '80px' }}>设计温度</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '80px' }}>设计人</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '80px' }}>容器类别</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '120px' }}>创建时间</th>
                  <th className="px-4 py-3 text-left font-medium text-[#1A1A1A]" style={{ fontSize: '13px', width: '100px' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, index) => (
                  <Fragment key={item.id}>
                    <tr
                      className={cn(
                        "border-b border-[#E8E8E8] transition-colors hover:bg-[#FAFBFC] cursor-pointer",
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
                      <td className="px-4">
                        <button
                          onClick={() => handleExpandRow(item.id)}
                          className="text-[#666666] hover:text-[#1A1A1A]"
                        >
                          {expandedRows.includes(item.id) ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentName}</td>
                      <td className="px-4 text-[#1890FF]" style={{ fontSize: '13px' }}>{item.equipmentPosition}</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentType}</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.equipmentModel}</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.drawingNumber}</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>
                        <div className="line-clamp-1" title={item.projectName}>{item.projectName}</div>
                      </td>
                      <td className="px-4 text-[#1890FF]" style={{ fontSize: '13px' }}>{item.productNumber}</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.designPressure} MPa</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.designTemperature} ℃</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.designer}</td>
                      <td className="px-4 text-[#1A1A1A]" style={{ fontSize: '13px' }}>{item.vesselCategory}</td>
                      <td className="px-4 text-[#999999]" style={{ fontSize: '13px' }}>{item.createdTime}</td>
                      <td className="px-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded" title="查看详情">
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
                    {expandedRows.includes(item.id) && (
                      <tr className="bg-[#F5F7FA]">
                        <td colSpan={15} className="px-4 py-4">
                          <div className="pl-12">
                            <h4 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '14px' }}>
                              关联问题
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white p-3 rounded border border-[#E8E8E8]">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-[#FA8C16]" style={{ fontSize: '13px' }}>制造问题</span>
                                  <span className="px-2 py-0.5 bg-[#FA8C16] text-white rounded" style={{ fontSize: '12px' }}>
                                    {item.manufacturingIssues}
                                  </span>
                                </div>
                                {item.manufacturingIssues > 0 ? (
                                  <div className="text-[#666666]" style={{ fontSize: '12px' }}>
                                    点击查看详细问题列表
                                  </div>
                                ) : (
                                  <div className="text-[#999999]" style={{ fontSize: '12px' }}>
                                    暂无制造问题
                                  </div>
                                )}
                              </div>
                              <div className="bg-white p-3 rounded border border-[#E8E8E8]">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-[#FF4D4F]" style={{ fontSize: '13px' }}>现场泄漏问题</span>
                                  <span className="px-2 py-0.5 bg-[#FF4D4F] text-white rounded" style={{ fontSize: '12px' }}>
                                    {item.fieldIssues}
                                  </span>
                                </div>
                                {item.fieldIssues > 0 ? (
                                  <div className="text-[#666666]" style={{ fontSize: '12px' }}>
                                    点击查看详细问题列表
                                  </div>
                                ) : (
                                  <div className="text-[#999999]" style={{ fontSize: '12px' }}>
                                    暂无现场问题
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {mockDrawingData.map((item) => (
            <DrawingCard
              key={item.id}
              equipmentName={item.equipmentName}
              equipmentPosition={item.equipmentPosition}
              equipmentType={item.equipmentType}
              equipmentModel={item.equipmentModel}
              drawingNumber={item.drawingNumber}
              projectName={item.projectName}
              productNumber={item.productNumber}
              designPressure={item.designPressure}
              designTemperature={item.designTemperature}
              designer={item.designer}
              reviewer={item.reviewer}
              approver={item.approver}
              vesselCategory={item.vesselCategory}
              manufacturingIssues={item.manufacturingIssues}
              fieldIssues={item.fieldIssues}
              createdTime={item.createdTime}
              selected={selectedRows.includes(item.id)}
              onSelect={() => handleSelectRow(item.id)}
            />
          ))}
        </div>
      )}

      {/* Bottom Statistics */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-4 text-[#666666]" style={{ fontSize: '14px' }}>
          <span>共找到 <span className="font-medium text-[#1A1A1A]">{mockDrawingData.length}</span> 条记录</span>
          {selectedRows.length > 0 && (
            <span>已选中 <span className="font-medium text-[#1890FF]">{selectedRows.length}</span> 条记录</span>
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
          
          <div className="flex items-center gap-2 ml-4">
            <Button
              variant={viewMode === "table" ? "default" : "outline"}
              size="icon"
              className={cn(
                "w-9 h-9",
                viewMode === "table" ? "bg-[#1E3A5F] text-white" : "border-[#E8E8E8]"
              )}
              onClick={() => setViewMode("table")}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "card" ? "default" : "outline"}
              size="icon"
              className={cn(
                "w-9 h-9",
                viewMode === "card" ? "bg-[#1E3A5F] text-white" : "border-[#E8E8E8]"
              )}
              onClick={() => setViewMode("card")}
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 ml-4">
            <Button variant="outline" size="sm" className="border-[#E8E8E8]">
              上一页
            </Button>
            <span className="px-3 py-1 text-[#666666]" style={{ fontSize: '14px' }}>1 / 1</span>
            <Button variant="outline" size="sm" className="border-[#E8E8E8]">
              下一页
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
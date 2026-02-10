import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Textarea } from "@/app/components/ui/textarea";
import { Check } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface ProjectCreateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface StepIndicatorProps {
  steps: { label: string; completed: boolean; current: boolean }[];
}

function StepIndicator({ steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                step.current
                  ? "bg-[#1E3A5F] text-white"
                  : step.completed
                  ? "bg-[#52C41A] text-white"
                  : "bg-gray-200 text-[#999999]"
              )}
            >
              {step.completed ? (
                <Check className="w-4 h-4" />
              ) : (
                <span style={{ fontSize: '14px' }}>{index + 1}</span>
              )}
            </div>
            <span
              className={cn(
                "mt-2 text-sm",
                step.current ? "text-[#1E3A5F] font-medium" : "text-[#999999]"
              )}
              style={{ fontSize: '12px' }}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-24 h-0.5 mx-4 mb-6",
                steps[index + 1].completed || steps[index + 1].current
                  ? "bg-[#1E3A5F]"
                  : "bg-gray-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function ProjectCreateDialog({ open, onOpenChange }: ProjectCreateDialogProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    projectName: "",
    customerName: "",
    contactPerson: "",
    productNumber: "",
    equipmentType: "",
    description: "",
    designPressure: "",
    designTemperature: "",
    diameter: "",
    material: "",
    designStandard: "",
    designer: "",
    reviewer: "",
    approver: "",
  });

  const steps = [
    { label: "基本信息", completed: currentStep > 0, current: currentStep === 0 },
    { label: "设备信息", completed: currentStep > 1, current: currentStep === 1 },
    { label: "设计人员", completed: currentStep > 2, current: currentStep === 2 },
  ];

  const handleNext = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log("创建项目:", formData);
    onOpenChange(false);
    setCurrentStep(0);
    // Reset form
    setFormData({
      projectName: "",
      customerName: "",
      contactPerson: "",
      productNumber: "",
      equipmentType: "",
      description: "",
      designPressure: "",
      designTemperature: "",
      diameter: "",
      material: "",
      designStandard: "",
      designer: "",
      reviewer: "",
      approver: "",
    });
  };

  const handleCancel = () => {
    onOpenChange(false);
    setCurrentStep(0);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle style={{ fontSize: '16px' }}>新建项目</DialogTitle>
        </DialogHeader>

        {/* Step Indicator */}
        <StepIndicator steps={steps} />

        {/* Step 1: Basic Information */}
        {currentStep === 0 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="projectName" style={{ fontSize: '14px' }}>
                工程项目名称 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Input
                id="projectName"
                placeholder="请输入工程项目名称"
                value={formData.projectName}
                onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                className="h-12 border-[#E8E8E8] rounded-md"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerName" style={{ fontSize: '14px' }}>
                客户名称 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Input
                id="customerName"
                placeholder="请输入客户名称"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="h-12 border-[#E8E8E8] rounded-md"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactPerson" style={{ fontSize: '14px' }}>
                业务联系人
              </Label>
              <Input
                id="contactPerson"
                placeholder="请输入业务联系人"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="h-12 border-[#E8E8E8] rounded-md"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="productNumber" style={{ fontSize: '14px' }}>
                产品编号 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Input
                id="productNumber"
                placeholder="格式：字母-年份-序号，如LP-2025-001"
                value={formData.productNumber}
                onChange={(e) => setFormData({ ...formData, productNumber: e.target.value })}
                className="h-12 border-[#E8E8E8] rounded-md"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipmentType" style={{ fontSize: '14px' }}>
                设备类型 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Select value={formData.equipmentType} onValueChange={(value) => setFormData({ ...formData, equipmentType: value })}>
                <SelectTrigger className="h-12 border-[#E8E8E8] rounded-md">
                  <SelectValue placeholder="请选择设备类型" />
                </SelectTrigger>
                <SelectContent>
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
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" style={{ fontSize: '14px' }}>
                项目描述
              </Label>
              <Textarea
                id="description"
                placeholder="请输入项目描述（最多2000字）"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="min-h-[100px] border-[#E8E8E8] rounded-md resize-none"
                maxLength={2000}
              />
              <div className="text-right text-[#999999]" style={{ fontSize: '12px' }}>
                {formData.description.length}/2000
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Equipment Information */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="designPressure" style={{ fontSize: '14px' }}>
                  设计压力 (MPa)
                </Label>
                <Input
                  id="designPressure"
                  placeholder="请输入设计压力"
                  value={formData.designPressure}
                  onChange={(e) => setFormData({ ...formData, designPressure: e.target.value })}
                  className="h-12 border-[#E8E8E8] rounded-md"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="designTemperature" style={{ fontSize: '14px' }}>
                  设计温度 (℃)
                </Label>
                <Input
                  id="designTemperature"
                  placeholder="请输入设计温度"
                  value={formData.designTemperature}
                  onChange={(e) => setFormData({ ...formData, designTemperature: e.target.value })}
                  className="h-12 border-[#E8E8E8] rounded-md"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="diameter" style={{ fontSize: '14px' }}>
                直径 (mm)
              </Label>
              <Input
                id="diameter"
                placeholder="请输入直径"
                value={formData.diameter}
                onChange={(e) => setFormData({ ...formData, diameter: e.target.value })}
                className="h-12 border-[#E8E8E8] rounded-md"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="material" style={{ fontSize: '14px' }}>
                主要材质
              </Label>
              <Input
                id="material"
                placeholder="请输入主要材质"
                value={formData.material}
                onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                className="h-12 border-[#E8E8E8] rounded-md"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="designStandard" style={{ fontSize: '14px' }}>
                设计标准
              </Label>
              <Select value={formData.designStandard} onValueChange={(value) => setFormData({ ...formData, designStandard: value })}>
                <SelectTrigger className="h-12 border-[#E8E8E8] rounded-md">
                  <SelectValue placeholder="请选择设计标准" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GB150">GB150 压力容器</SelectItem>
                  <SelectItem value="ASME">ASME 锅炉及压力容器规范</SelectItem>
                  <SelectItem value="EN13445">EN13445 非直接火加热压力容器</SelectItem>
                  <SelectItem value="JB4732">JB4732 钢制压力容器</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E8E8E8]">
              <div className="text-[#666666] mb-2" style={{ fontSize: '13px' }}>
                💡 提示：您可以从历史项目复制配置
              </div>
              <Button variant="outline" size="sm" className="border-[#1890FF] text-[#1890FF] hover:bg-[#E6F7FF]">
                从历史项目导入
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Design Personnel */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="designer" style={{ fontSize: '14px' }}>
                设计人 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Select value={formData.designer} onValueChange={(value) => setFormData({ ...formData, designer: value })}>
                <SelectTrigger className="h-12 border-[#E8E8E8] rounded-md">
                  <SelectValue placeholder="请选择或输入设计人" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="张三">张三</SelectItem>
                  <SelectItem value="李四">李四</SelectItem>
                  <SelectItem value="王五">王五</SelectItem>
                  <SelectItem value="赵六">赵六</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reviewer" style={{ fontSize: '14px' }}>
                校对人 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Select value={formData.reviewer} onValueChange={(value) => setFormData({ ...formData, reviewer: value })}>
                <SelectTrigger className="h-12 border-[#E8E8E8] rounded-md">
                  <SelectValue placeholder="请选择或输入校对人" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="张三">张三</SelectItem>
                  <SelectItem value="李四">李四</SelectItem>
                  <SelectItem value="王五">王五</SelectItem>
                  <SelectItem value="赵六">赵六</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="approver" style={{ fontSize: '14px' }}>
                审核人 <span className="text-[#FF4D4F]">*</span>
              </Label>
              <Select value={formData.approver} onValueChange={(value) => setFormData({ ...formData, approver: value })}>
                <SelectTrigger className="h-12 border-[#E8E8E8] rounded-md">
                  <SelectValue placeholder="请选择或输入审核人" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="张三">张三</SelectItem>
                  <SelectItem value="李四">李四</SelectItem>
                  <SelectItem value="王五">王五</SelectItem>
                  <SelectItem value="赵六">赵六</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Summary preview */}
            <div className="mt-6 p-4 bg-[#F5F7FA] rounded-lg border border-[#E8E8E8]">
              <h4 className="font-medium text-[#1A1A1A] mb-3" style={{ fontSize: '14px' }}>
                项目信息预览
              </h4>
              <div className="space-y-2 text-[#666666]" style={{ fontSize: '13px' }}>
                <div className="flex">
                  <span className="w-24">项目名称:</span>
                  <span className="flex-1 text-[#1A1A1A]">{formData.projectName || "未填写"}</span>
                </div>
                <div className="flex">
                  <span className="w-24">客户名称:</span>
                  <span className="flex-1 text-[#1A1A1A]">{formData.customerName || "未填写"}</span>
                </div>
                <div className="flex">
                  <span className="w-24">产品编号:</span>
                  <span className="flex-1 text-[#1A1A1A]">{formData.productNumber || "未填写"}</span>
                </div>
                <div className="flex">
                  <span className="w-24">设备类型:</span>
                  <span className="flex-1 text-[#1A1A1A]">{formData.equipmentType || "未填写"}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-[#E8E8E8]">
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="text-[#666666]"
          >
            取消
          </Button>
          
          {currentStep > 0 && (
            <Button
              variant="outline"
              onClick={handlePrevious}
              className="border-[#E8E8E8]"
            >
              上一步
            </Button>
          )}
          
          {currentStep < 2 ? (
            <Button
              onClick={handleNext}
              className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white min-w-[80px]"
            >
              下一步
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white min-w-[100px]"
            >
              完成创建
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

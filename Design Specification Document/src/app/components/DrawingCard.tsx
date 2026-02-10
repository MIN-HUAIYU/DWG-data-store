import { Eye, Edit2, Trash2, AlertTriangle } from "lucide-react";

interface DrawingCardProps {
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
  manufacturingIssues: number;
  fieldIssues: number;
  createdTime: string;
  selected?: boolean;
  onSelect?: () => void;
}

export function DrawingCard({
  equipmentName,
  equipmentPosition,
  equipmentType,
  equipmentModel,
  drawingNumber,
  projectName,
  productNumber,
  designPressure,
  designTemperature,
  designer,
  vesselCategory,
  manufacturingIssues,
  fieldIssues,
  createdTime,
  selected,
  onSelect,
}: DrawingCardProps) {
  return (
    <div
      className="bg-white rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer group relative"
      style={{
        height: '280px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        border: selected ? '2px solid #1890FF' : '2px solid transparent',
      }}
      onClick={onSelect}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-medium text-[#1A1A1A] mb-1" style={{ fontSize: '16px' }}>
            {equipmentName}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-[#1890FF] font-medium" style={{ fontSize: '14px' }}>
              {equipmentPosition}
            </span>
            <span className="text-[#999999]" style={{ fontSize: '12px' }}>|</span>
            <span className="text-[#666666]" style={{ fontSize: '13px' }}>
              {drawingNumber}
            </span>
          </div>
        </div>
        
        {selected && (
          <div className="absolute top-3 right-3 w-5 h-5 bg-[#1890FF] rounded-full flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>

      {/* Equipment Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-[#666666]" style={{ fontSize: '13px' }}>设备类型</span>
          <span className="px-2 py-1 bg-[#E6F7FF] text-[#1890FF] rounded" style={{ fontSize: '12px' }}>
            {equipmentType}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-[#666666]" style={{ fontSize: '13px' }}>设备型号</span>
          <span className="text-[#1A1A1A]" style={{ fontSize: '13px' }}>{equipmentModel}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#666666]" style={{ fontSize: '13px' }}>产品编号</span>
          <span className="text-[#1890FF]" style={{ fontSize: '13px' }}>{productNumber}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#666666]" style={{ fontSize: '13px' }}>容器类别</span>
          <span className="text-[#1A1A1A]" style={{ fontSize: '13px' }}>{vesselCategory}</span>
        </div>
      </div>

      {/* Technical Parameters */}
      <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-[#E8E8E8]">
        <div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>设计压力</div>
          <div className="text-[#1A1A1A] font-medium" style={{ fontSize: '14px' }}>{designPressure} MPa</div>
        </div>
        <div>
          <div className="text-[#999999] mb-1" style={{ fontSize: '12px' }}>设计温度</div>
          <div className="text-[#1A1A1A] font-medium" style={{ fontSize: '14px' }}>{designTemperature} ℃</div>
        </div>
      </div>

      {/* Footer - Issues and Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {manufacturingIssues > 0 && (
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-4 h-4 text-[#FA8C16]" />
              <span className="text-[#FA8C16]" style={{ fontSize: '12px' }}>制造 {manufacturingIssues}</span>
            </div>
          )}
          {fieldIssues > 0 && (
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-4 h-4 text-[#FF4D4F]" />
              <span className="text-[#FF4D4F]" style={{ fontSize: '12px' }}>现场 {fieldIssues}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="p-1.5 hover:bg-gray-100 rounded"
            onClick={(e) => {
              e.stopPropagation();
            }}
            title="查看详情"
          >
            <Eye className="w-4 h-4 text-[#1890FF]" />
          </button>
          <button
            className="p-1.5 hover:bg-gray-100 rounded"
            onClick={(e) => {
              e.stopPropagation();
            }}
            title="编辑"
          >
            <Edit2 className="w-4 h-4 text-[#666666]" />
          </button>
          <button
            className="p-1.5 hover:bg-gray-100 rounded"
            onClick={(e) => {
              e.stopPropagation();
            }}
            title="删除"
          >
            <Trash2 className="w-4 h-4 text-[#FF4D4F]" />
          </button>
        </div>
      </div>

      {/* Project Info */}
      <div className="mt-3 pt-3 border-t border-[#E8E8E8]">
        <div className="text-[#666666] line-clamp-1 mb-1" style={{ fontSize: '12px' }}>
          {projectName}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#999999]" style={{ fontSize: '12px' }}>设计: {designer}</span>
          <span className="text-[#999999]" style={{ fontSize: '12px' }}>{createdTime}</span>
        </div>
      </div>
    </div>
  );
}

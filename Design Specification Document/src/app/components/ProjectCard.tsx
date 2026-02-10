import { MoreVertical, CheckCircle, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import { cn } from "./ui/utils";

interface ProjectCardProps {
  projectName: string;
  customerName: string;
  productNumber: string;
  equipmentType: string;
  isCompleted: boolean;
  manufacturingIssues: number;
  fieldIssues: number;
  createdTime: string;
  onEdit?: () => void;
  onView?: () => void;
  onDelete?: () => void;
}

export function ProjectCard({
  projectName,
  customerName,
  productNumber,
  equipmentType,
  isCompleted,
  manufacturingIssues,
  fieldIssues,
  createdTime,
  onEdit,
  onView,
  onDelete,
}: ProjectCardProps) {
  const hasIssues = manufacturingIssues > 0 || fieldIssues > 0;
  
  return (
    <div 
      className="relative w-full bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer group overflow-hidden border border-transparent hover:border-[#1890FF]/20"
      style={{ 
        height: '240px',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
      }}
      onClick={onView}
    >
      {/* Gradient overlay for completed projects */}
      {isCompleted && (
        <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#52C41A] to-transparent rounded-bl-full" />
        </div>
      )}
      
      {/* Status indicator line */}
      <div 
        className={cn(
          "absolute top-0 left-0 right-0 h-1 rounded-t-2xl transition-all",
          isCompleted ? "bg-gradient-to-r from-[#52C41A] to-[#73D13D]" : "bg-gradient-to-r from-[#1890FF] to-[#40A9FF]"
        )}
      />

      {/* Header - Project name and menu */}
      <div className="flex items-start justify-between mb-4 mt-1">
        <div className="flex-1 mr-2">
          <h3 
            className="font-semibold text-[#1A1A1A] line-clamp-2 leading-snug mb-1"
            style={{ fontSize: '16px' }}
          >
            {projectName}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            {isCompleted ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#F0FAF0] to-[#E6F7E6] text-[#52C41A] border border-[#52C41A]/20" style={{ fontSize: '11px', fontWeight: 500 }}>
                <CheckCircle className="w-3 h-3" />
                已完成
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#E6F7FF] to-[#D6EFFF] text-[#1890FF] border border-[#1890FF]/20" style={{ fontSize: '11px', fontWeight: 500 }}>
                <Clock className="w-3 h-3" />
                进行中
              </span>
            )}
            <span 
              className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#F0F5FF] to-[#E6EFFF] text-[#1890FF] border border-[#1890FF]/10"
              style={{ fontSize: '11px', fontWeight: 500 }}
            >
              {equipmentType}
            </span>
          </div>
        </div>
        <button 
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-2 hover:bg-gray-50 rounded-lg"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <MoreVertical className="w-4 h-4 text-[#666666]" />
        </button>
      </div>

      {/* Middle - Customer and product info */}
      <div className="space-y-3 mb-4 pb-4 border-b border-[#F0F0F0]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1890FF] to-[#096DD9] flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[#999999] mb-0.5" style={{ fontSize: '11px' }}>客户单位</div>
            <div className="text-[#1A1A1A] truncate font-medium" style={{ fontSize: '13px' }}>
              {customerName}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[#999999] mb-0.5" style={{ fontSize: '11px' }}>产品编号</div>
            <div className="text-[#1890FF] font-semibold cursor-pointer hover:underline" style={{ fontSize: '13px' }}>
              {productNumber}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom - Issues and time */}
      <div className="space-y-2">
        {hasIssues ? (
          <div className="flex items-center gap-2">
            {manufacturingIssues > 0 && (
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FFF7E6] border border-[#FFD591]/30">
                <AlertTriangle className="w-3.5 h-3.5 text-[#FA8C16]" />
                <span className="text-[#FA8C16] font-medium" style={{ fontSize: '12px' }}>
                  制造 {manufacturingIssues}
                </span>
              </div>
            )}
            {fieldIssues > 0 && (
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FFF1F0] border border-[#FFCCC7]/30">
                <AlertTriangle className="w-3.5 h-3.5 text-[#FF4D4F]" />
                <span className="text-[#FF4D4F] font-medium" style={{ fontSize: '12px' }}>
                  现场 {fieldIssues}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-[#52C41A]" style={{ fontSize: '12px' }}>
            <CheckCircle className="w-3.5 h-3.5" />
            <span className="font-medium">无质量问题</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-[#999999]" style={{ fontSize: '11px' }}>
            {createdTime}
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-[#1890FF] text-[11px] font-medium">查看详情 →</span>
          </div>
        </div>
      </div>
    </div>
  );
}
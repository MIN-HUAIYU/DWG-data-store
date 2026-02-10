// Mock data for the entire application

export interface ProjectData {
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
  isCompleted: boolean;
  manufacturingIssues: number;
  fieldIssues: number;
  createdTime: string;
}

export interface DrawingData {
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

export interface IssueData {
  id: number;
  issueNumber: string;
  title: string;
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
  dueDate?: string;
  attachments?: number;
  comments?: number;
}

export const mockProjects: ProjectData[] = [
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
    isCompleted: true,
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
    isCompleted: false,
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
    isCompleted: false,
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
    isCompleted: true,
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
    isCompleted: false,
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
    isCompleted: false,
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
    isCompleted: true,
    manufacturingIssues: 0,
    fieldIssues: 0,
    createdTime: "2024-10-01 13:45",
  },
  {
    id: 8,
    projectName: "扬子石化精馏塔设备更新",
    customerName: "扬子石油化工有限责任公司",
    productNumber: "LP-2024-125",
    equipmentType: "塔器",
    equipmentCount: 3,
    contractAmount: 6700000,
    status: "已交付",
    progress: 100,
    startDate: "2024-09-01",
    expectedEndDate: "2024-11-15",
    actualEndDate: "2024-11-15",
    projectManager: "王五",
    designer: "王五",
    isCompleted: true,
    manufacturingIssues: 0,
    fieldIssues: 0,
    createdTime: "2024-09-01 08:30",
  },
  {
    id: 9,
    projectName: "福建炼化一期项目换热设备采购",
    customerName: "福建炼油化工有限公司",
    productNumber: "LP-2024-120",
    equipmentType: "焊接板式换热器",
    equipmentCount: 9,
    contractAmount: 3200000,
    status: "制造中",
    progress: 75,
    startDate: "2024-11-01",
    expectedEndDate: "2025-02-15",
    projectManager: "赵六",
    designer: "张三",
    isCompleted: false,
    manufacturingIssues: 1,
    fieldIssues: 0,
    createdTime: "2024-11-01 10:00",
  },
];

export const mockDrawings: DrawingData[] = [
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

export const mockIssues: IssueData[] = [
  {
    id: 1,
    issueNumber: "ISS-2025-001",
    title: "板片焊接处微小裂纹",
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
    dueDate: "2025-01-25",
    attachments: 2,
    comments: 5,
  },
  {
    id: 2,
    issueNumber: "ISS-2025-002",
    title: "接口处轻微泄漏",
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
    dueDate: "2025-01-24",
    attachments: 0,
    comments: 1,
  },
  {
    id: 3,
    title: "板片间距不均匀",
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
    dueDate: "2025-01-22",
    attachments: 3,
    comments: 8,
  },
  {
    id: 4,
    issueNumber: "ISS-2025-004",
    title: "换热面积计算偏差",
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
    dueDate: "2025-01-28",
    attachments: 1,
    comments: 2,
  },
  {
    id: 5,
    issueNumber: "ISS-2025-005",
    title: "法兰密封面损伤",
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
    attachments: 4,
    comments: 6,
  },
  {
    id: 6,
    issueNumber: "ISS-2025-006",
    title: "表面处理不合规",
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
    dueDate: "2025-01-30",
    attachments: 0,
    comments: 0,
  },
  {
    id: 7,
    issueNumber: "ISS-2025-007",
    title: "罐底焊缝渗漏",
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
    title: "标识牌偏移",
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

export interface FileData {
  id: number;
  fileName: string;
  fileType: string;
  fileSize: string;
  uploadTime: string;
  uploader: string;
  productNumber: string;
}

export const mockFiles: FileData[] = [
  {
    id: 1,
    fileName: "项目技术规格书.pdf",
    fileType: "PDF",
    fileSize: "2.5 MB",
    uploadTime: "2024-12-01 10:00",
    uploader: "张三",
    productNumber: "LP-2025-001"
  },
  {
    id: 2,
    fileName: "合同副本.pdf",
    fileType: "PDF",
    fileSize: "1.8 MB",
    uploadTime: "2024-12-02 14:30",
    uploader: "王五",
    productNumber: "LP-2025-001"
  },
  {
    id: 3,
    fileName: "设备参数表.xlsx",
    fileType: "Excel",
    fileSize: "45 KB",
    uploadTime: "2025-01-10 09:15",
    uploader: "李四",
    productNumber: "LP-2025-002"
  },
  {
    id: 4,
    fileName: "验收报告.docx",
    fileType: "Word",
    fileSize: "1.2 MB",
    uploadTime: "2025-01-15 16:00",
    uploader: "赵六",
    productNumber: "LP-2025-003"
  }
];

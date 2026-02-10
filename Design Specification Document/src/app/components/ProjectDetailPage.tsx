import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  User, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Hash, 
  DollarSign,
  Download,
  Share2,
  MoreHorizontal,
  Filter
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { mockProjects, mockDrawings, mockIssues, mockFiles } from "@/app/data/mockData";
import { cn } from "@/app/components/ui/utils";

export function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [drawings, setDrawings] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    // Find project by ID
    const foundProject = mockProjects.find(p => p.id === Number(id));
    if (foundProject) {
      setProject(foundProject);
      
      // Filter related data
      const relatedDrawings = mockDrawings.filter(d => d.productNumber === foundProject.productNumber);
      setDrawings(relatedDrawings);

      const relatedIssues = mockIssues.filter(i => i.productNumber === foundProject.productNumber);
      setIssues(relatedIssues);

      const relatedFiles = mockFiles.filter(f => f.productNumber === foundProject.productNumber);
      setFiles(relatedFiles);

      // Generate activities
      const allActivities = [
        { text: "项目创建", time: foundProject.createdTime, type: "create" },
        ...relatedDrawings.map(d => ({ text: `上传了图纸 ${d.drawingNumber}`, time: d.createdTime, type: "upload" })),
        ...relatedIssues.map(i => ({ text: `新建了问题 ${i.issueNumber}`, time: i.createdTime, type: "issue" })),
        ...relatedFiles.map(f => ({ text: `上传了文件 ${f.fileName}`, time: f.uploadTime, type: "file" }))
      ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
       .slice(0, 5);
       
      setActivities(allActivities);
    }
  }, [id]);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <p className="mt-4 text-muted-foreground">正在加载项目信息...</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已完成":
      case "已交付":
        return "bg-green-100 text-green-700 border-green-200";
      case "制造中":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "设计中":
        return "bg-orange-100 text-orange-700 border-orange-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7FA]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate("/projects")}
            className="text-gray-500 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回列表
          </Button>
          <div className="h-4 w-px bg-gray-300" />
          <span className="text-sm text-gray-500">项目管理</span>
          <span className="text-sm text-gray-300">/</span>
          <span className="text-sm text-gray-900 font-medium">{project.productNumber}</span>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{project.projectName}</h1>
              <Badge className={cn("font-normal", getStatusColor(project.status))}>
                {project.status}
              </Badge>
            </div>
            <p className="text-gray-500 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              {project.customerName}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              分享
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              导出报告
            </Button>
            <Button>
              编辑项目
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-6 mt-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <Hash className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">产品编号</p>
              <p className="text-sm font-medium text-gray-900">{project.productNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">项目经理</p>
              <p className="text-sm font-medium text-gray-900">{project.projectManager}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">交付时间</p>
              <p className="text-sm font-medium text-gray-900">{project.expectedEndDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">合同金额</p>
              <p className="text-sm font-medium text-gray-900">¥ {(project.contractAmount / 10000).toFixed(2)}万</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white border border-gray-200 p-1">
            <TabsTrigger value="overview">项目概览</TabsTrigger>
            <TabsTrigger value="drawings">图纸管理</TabsTrigger>
            <TabsTrigger value="issues">问题追踪</TabsTrigger>
            <TabsTrigger value="files">附件文档</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>项目进度</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-500">总体进度</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4">
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <div className="text-2xl font-bold text-gray-900 mb-1">{project.equipmentCount}</div>
                          <div className="text-xs text-gray-500">设备总数</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <div className="text-2xl font-bold text-gray-900 mb-1">{drawings.length}</div>
                          <div className="text-xs text-gray-500">图纸数量</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <div className="text-2xl font-bold text-red-600 mb-1">{issues.filter(i => i.status !== 'Closed').length}</div>
                          <div className="text-xs text-gray-500">待处理问题</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg text-center">
                          <div className="text-2xl font-bold text-gray-900 mb-1">{issues.filter(i => i.issueType === '设计问题').length}</div>
                          <div className="text-xs text-gray-500">设计变更</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>设备列表 ({drawings.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {drawings.length > 0 ? (
                      <div className="border rounded-lg divide-y">
                        {drawings.map((drawing) => (
                          <div key={drawing.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-gray-500" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{drawing.equipmentName}</p>
                                <p className="text-sm text-gray-500">位号: {drawing.equipmentPosition}</p>
                              </div>
                            </div>
                            <Badge variant="outline">{project.status}</Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500 text-sm">暂无设备数据</div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>项目团队</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
                            PM
                          </div>
                          <div>
                            <p className="text-sm font-medium">{project.projectManager}</p>
                            <p className="text-xs text-gray-500">项目经理</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs font-bold">
                            DE
                          </div>
                          <div>
                            <p className="text-sm font-medium">{project.designer}</p>
                            <p className="text-xs text-gray-500">主设人员</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>最近动态</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 relative pl-4 border-l border-gray-200">
                      {activities.length > 0 ? activities.map((activity, i) => (
                        <div key={i} className="relative">
                          <div className={cn(
                            "absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white",
                            activity.type === 'create' ? "bg-green-500" :
                            activity.type === 'upload' ? "bg-blue-500" :
                            activity.type === 'issue' ? "bg-red-500" : "bg-gray-400"
                          )} />
                          <p className="text-sm text-gray-900">{activity.text}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                        </div>
                      )) : (
                        <div className="text-sm text-gray-500">暂无动态</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="drawings">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>图纸列表 ({drawings.length})</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      筛选
                    </Button>
                    <Button size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      批量下载
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {drawings.length > 0 ? (
                  <div className="border rounded-md">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">图号</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">设备名称</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">版本</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">状态</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">提交时间</th>
                          <th className="px-4 py-3 text-right font-medium text-gray-500">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {drawings.map((drawing) => (
                          <tr key={drawing.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">{drawing.drawingNumber}</td>
                            <td className="px-4 py-3">{drawing.equipmentName}</td>
                            <td className="px-4 py-3">Rev.{drawing.version}</td>
                            <td className="px-4 py-3">
                              <Badge variant="outline" className={
                                drawing.status === 'Approved' ? 'text-green-600 bg-green-50 border-green-200' :
                                drawing.status === 'Reviewing' ? 'text-blue-600 bg-blue-50 border-blue-200' :
                                'text-gray-600 bg-gray-50 border-gray-200'
                              }>
                                {drawing.status === 'Approved' ? '已批准' : 
                                 drawing.status === 'Reviewing' ? '审核中' : '草稿'}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-gray-500">{drawing.submissionDate}</td>
                            <td className="px-4 py-3 text-right">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无图纸数据</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="issues">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>问题列表 ({issues.length})</CardTitle>
                  <Button variant="destructive" size="sm">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    新建问题
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {issues.length > 0 ? (
                  <div className="space-y-4">
                    {issues.map((issue) => (
                      <div key={issue.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50">
                        <div className={cn(
                          "w-2 h-2 mt-2 rounded-full flex-shrink-0",
                          issue.priority === 'High' ? 'bg-red-500' :
                          issue.priority === 'Medium' ? 'bg-orange-500' : 'bg-blue-500'
                        )} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-gray-900">{issue.issueNumber} - {issue.description}</h4>
                            <Badge variant="secondary" className={
                              issue.status === 'Open' ? 'bg-red-100 text-red-700' : 
                              issue.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 
                              'bg-gray-100 text-gray-700'
                            }>
                              {issue.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" /> {issue.assignedTo}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {issue.dueDate}
                            </span>
                            <span>{issue.type}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无未解决问题</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="files">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>附件文档 ({files.length})</CardTitle>
                  <Button size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    上传文档
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {files.length > 0 ? (
                  <div className="border rounded-md">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">文件名</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">类型</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">大小</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">上传人</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-500">上传时间</th>
                          <th className="px-4 py-3 text-right font-medium text-gray-500">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {files.map((file) => (
                          <tr key={file.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium flex items-center gap-2">
                              <FileText className="w-4 h-4 text-gray-400" />
                              {file.fileName}
                            </td>
                            <td className="px-4 py-3">{file.fileType}</td>
                            <td className="px-4 py-3">{file.fileSize}</td>
                            <td className="px-4 py-3">{file.uploader}</td>
                            <td className="px-4 py-3 text-gray-500">{file.uploadTime}</td>
                            <td className="px-4 py-3 text-right">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Download className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无附件文档</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

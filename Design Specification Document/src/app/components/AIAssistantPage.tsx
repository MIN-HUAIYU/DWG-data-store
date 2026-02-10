import { useState, useRef, useEffect } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Bot, Send, User, Sparkles, FileText, Database, TrendingUp, Settings, Trash2 } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface Conversation {
  id: number;
  title: string;
  timestamp: string;
  messageCount: number;
}

const quickQuestions = [
  {
    icon: <FileText className="w-4 h-4" />,
    title: "项目统计",
    question: "帮我统计一下本月完成的项目数量和合同总额",
  },
  {
    icon: <Database className="w-4 h-4" />,
    title: "问题分析",
    question: "分析最近的质量问题，找出常见的问题类型",
  },
  {
    icon: <TrendingUp className="w-4 h-4" />,
    title: "业绩报告",
    question: "生成本季度的业绩报告，包括关键指标和趋势分析",
  },
  {
    icon: <Settings className="w-4 h-4" />,
    title: "设备检索",
    question: "帮我查找所有压力等级大于2.5MPa的设备",
  },
];

const mockConversations: Conversation[] = [
  {
    id: 1,
    title: "项目进度查询",
    timestamp: "2025-01-22 14:30",
    messageCount: 8,
  },
  {
    id: 2,
    title: "质量问题分析",
    timestamp: "2025-01-21 10:15",
    messageCount: 12,
  },
  {
    id: 3,
    title: "业绩数据统计",
    timestamp: "2025-01-20 16:45",
    messageCount: 6,
  },
];

export function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "您好！我是蓝科高新智能助手，很高兴为您服务。我可以帮您查询项目信息、分析数据、生成报告等。请问有什么可以帮到您的吗？",
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);

  useEffect(() => {
    // Auto scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: generateAIResponse(inputValue),
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (question: string): string => {
    if (question.includes("项目") || question.includes("统计")) {
      return "根据系统数据统计，本月共完成5个项目，合同总额达到2180万元。其中：\n\n1. 中石化炼化一体化项目 - 350万元\n2. 万华化学反应釜系统改造项目 - 560万元\n3. 宝钢制冷系统优化项目 - 280万元\n4. 扬子石化精馏塔设备更新 - 670万元\n5. 福建炼化一期项目 - 320万元（部分完成）\n\n较上月增长15%，业绩表现良好。";
    } else if (question.includes("问题") || question.includes("分析")) {
      return "根据问题追踪系统的数据分析，最近30天内共记录8个问题：\n\n• 制造问题：3个（37.5%）\n• 现场泄漏问题：3个（37.5%）\n• 设计问题：1个（12.5%）\n• 质量问题：1个（12.5%）\n\n主要问题集中在焊接质量和密封性能方面。建议加强生产过程质量控制，重点关注焊接工艺和密封面处理。";
    } else if (question.includes("设备") || question.includes("查找")) {
      return "已为您检索到5台压力等级大于2.5MPa的设备：\n\n1. 板式换热器 E-101 - 设计压力2.5MPa\n2. 反应釜 R-301 - 设计压力3.2MPa\n3. 管壳式换热器 E-401 - 设计压力4.0MPa\n4. 管壳式换热器 E-402 - 设计压力4.0MPa\n5. 管壳式换热器 E-403 - 设计压力4.0MPa\n\n这些设备均属于第三类压力容器，需要严格按照规范进行设计、制造和检验。";
    } else if (question.includes("报告") || question.includes("生成")) {
      return "正在为您生成本季度业绩报告...\n\n【关键指标】\n• 项目总数：18个\n• 完成项目：12个（完成率66.7%）\n• 合同总额：6,580万元\n• 设备总数：72台/套\n\n【趋势分析】\n• 项目数量环比增长22%\n• 合同金额同比增长35%\n• 客户满意度保持在95%以上\n\n【重点项目】\n1. 中海油海上平台项目（890万元）\n2. 扬子石化精馏塔项目（670万元）\n3. 万华化学反应釜项目（560万元）\n\n完整报告已准备好，您可以选择导出PDF或Excel格式。";
    } else {
      return "感谢您的提问。我已经理解了您的需求。我可以为您提供以下帮助：\n\n• 查询项目信息和进度\n• 统计分析业绩数据\n• 检索图纸和设备信息\n• 追踪和分析问题\n• 生成各类报告\n\n请告诉我您需要什么具体信息，我会尽力为您提供准确的答案。";
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleNewConversation = () => {
    setMessages([
      {
        id: 1,
        role: "assistant",
        content: "您好！我是蓝科高新智能助手，很高兴为您服务。我可以帮您查询项目信息、分析数据、生成报告等。请问有什么可以帮到您的吗？",
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setSelectedConversation(null);
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left Sidebar - Conversation History */}
      <div className="w-64 bg-white border-r border-[#E8E8E8] flex flex-col">
        <div className="p-4 border-b border-[#E8E8E8]">
          <Button
            className="w-full bg-[#1E3A5F] hover:bg-[#2A4A6F] text-white h-10"
            onClick={handleNewConversation}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            新建会话
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-2">
            <div className="text-[#999999] px-2 mb-2" style={{ fontSize: '12px' }}>
              历史会话
            </div>
            {mockConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={cn(
                  "w-full text-left p-3 rounded-lg transition-colors hover:bg-[#F5F7FA] group",
                  selectedConversation === conv.id && "bg-[#E3F0FF]"
                )}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="text-[#1A1A1A] font-medium line-clamp-1 flex-1" style={{ fontSize: '13px' }}>
                    {conv.title}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-[#999999]" style={{ fontSize: '11px' }}>
                    {conv.timestamp}
                  </div>
                  <div className="text-[#999999]" style={{ fontSize: '11px' }}>
                    {conv.messageCount}条消息
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA]">
        {/* Chat Header */}
        <div className="bg-white border-b border-[#E8E8E8]/50 px-6 py-4 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#1890FF]/5 to-transparent rounded-full -mr-20 -mt-20" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1890FF] to-[#40A9FF] rounded-2xl blur-lg opacity-50" />
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-[#1A1A1A] flex items-center gap-2" style={{ fontSize: '16px' }}>
                蓝科高新智能助手
                <span className="px-2 py-0.5 bg-gradient-to-r from-[#52C41A]/10 to-[#73D13D]/10 text-[#52C41A] rounded-full text-[10px] font-medium border border-[#52C41A]/20">
                  在线
                </span>
              </h2>
              <div className="text-[#999999] flex items-center gap-2" style={{ fontSize: '12px' }}>
                <span>基于 GPT-4 模型</span>
                <span>•</span>
                <span>响应时间 &lt; 2s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Quick Questions - Only show at start */}
            {messages.length === 1 && (
              <div className="mb-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#F0F5FF] to-[#E6F0FF] rounded-full mb-3 border border-[#1890FF]/20">
                    <Sparkles className="w-4 h-4 text-[#1890FF]" />
                    <span className="text-[#1890FF] font-medium" style={{ fontSize: '13px' }}>
                      快速开始
                    </span>
                  </div>
                  <h3 className="text-[#1A1A1A] font-semibold mb-2" style={{ fontSize: '16px' }}>
                    我能为您做什么？
                  </h3>
                  <p className="text-[#666666]" style={{ fontSize: '14px' }}>
                    选择下方问题快速开始，或直接输入您的问题
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {quickQuestions.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(item.question)}
                      className="bg-white p-5 rounded-2xl border border-[#E8E8E8] hover:border-[#1890FF] hover:shadow-xl transition-all text-left group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1890FF]/5 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform" />
                      <div className="relative">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E6F7FF] to-[#D6EFFF] flex items-center justify-center text-[#1890FF] group-hover:scale-110 transition-transform">
                            {item.icon}
                          </div>
                          <div className="font-semibold text-[#1A1A1A] group-hover:text-[#1890FF] transition-colors" style={{ fontSize: '14px' }}>
                            {item.title}
                          </div>
                        </div>
                        <div className="text-[#666666] leading-relaxed" style={{ fontSize: '13px' }}>
                          {item.question}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1890FF] to-[#40A9FF] rounded-xl blur-md opacity-30" />
                    <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center shadow-lg">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  </div>
                )}

                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl p-5 shadow-lg relative overflow-hidden",
                    message.role === "user"
                      ? "bg-gradient-to-br from-[#1E3A5F] to-[#2A5080] text-white"
                      : "bg-white border border-[#E8E8E8]/50"
                  )}
                >
                  {message.role === "user" && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
                  )}
                  <div
                    className={cn(
                      "whitespace-pre-wrap relative z-10",
                      message.role === "user" ? "text-white" : "text-[#1A1A1A]"
                    )}
                    style={{ fontSize: '14px', lineHeight: '1.7' }}
                  >
                    {message.content}
                  </div>
                  <div
                    className={cn(
                      "mt-3 flex items-center gap-2 relative z-10",
                      message.role === "user" ? "text-white/60" : "text-[#999999]"
                    )}
                    style={{ fontSize: '11px' }}
                  >
                    <span>{message.timestamp}</span>
                    {message.role === "assistant" && (
                      <>
                        <span>•</span>
                        <button className="hover:text-[#1890FF] transition-colors">复制</button>
                        <span>•</span>
                        <button className="hover:text-[#1890FF] transition-colors">分享</button>
                      </>
                    )}
                  </div>
                </div>

                {message.role === "user" && (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E6F7FF] to-[#D6EFFF] flex items-center justify-center flex-shrink-0 shadow-md">
                    <User className="w-5 h-5 text-[#1890FF]" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-4 justify-start animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1890FF] to-[#40A9FF] rounded-xl blur-md opacity-30" />
                  <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1890FF] to-[#40A9FF] flex items-center justify-center shadow-lg">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="bg-white border border-[#E8E8E8]/50 rounded-2xl px-6 py-4 shadow-lg">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#1890FF] to-[#40A9FF] animate-bounce"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#1890FF] to-[#40A9FF] animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#1890FF] to-[#40A9FF] animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-white/80 backdrop-blur-md border-t border-[#E8E8E8]/50 p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#1890FF]/20 to-transparent" />
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入您的问题... (Shift + Enter 换行)"
                  className="h-14 px-5 pr-12 border-[#E8E8E8] rounded-2xl bg-white shadow-sm hover:shadow-md focus:shadow-lg transition-all"
                  style={{ fontSize: '14px' }}
                />
                <kbd className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 bg-[#F5F7FA] text-[#999999] rounded text-[10px] font-medium border border-[#E8E8E8]">
                  ↵
                </kbd>
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="bg-gradient-to-r from-[#1E3A5F] to-[#2A5080] hover:from-[#2A4A6F] hover:to-[#365890] text-white h-14 px-8 rounded-2xl shadow-lg shadow-[#1E3A5F]/20 hover:shadow-xl hover:shadow-[#1E3A5F]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-4 h-4 mr-2" />
                <span className="font-medium">发送</span>
              </Button>
            </div>
            <div className="mt-3 text-[#999999] text-center flex items-center justify-center gap-2" style={{ fontSize: '11px' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#52C41A] animate-pulse" />
              <span>AI助手可能会产生不准确的信息，请注意核实重要内容</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
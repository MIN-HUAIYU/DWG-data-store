import { useState, useEffect, useMemo } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Button } from "@/app/components/ui/button";
import { Search, Folder, FileText, Database, AlertTriangle, Clock, TrendingUp, X, Filter, SlidersHorizontal, Star, History, Trash2 } from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import { Badge } from "@/app/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { mockProjects, mockDrawings, mockIssues } from "@/app/data/mockData";

interface SearchResult {
  id: string;
  originalId: number;
  type: "project" | "drawing" | "equipment" | "issue";
  title: string;
  subtitle?: string;
  description?: string;
  metadata?: string;
  badge?: string;
  icon: React.ReactNode;
  timestamp?: string;
  priority?: "high" | "medium" | "low";
}

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const typeConfig = {
  project: {
    label: "项目",
    color: "text-[#1890FF]",
    bgColor: "bg-[#E6F7FF]",
    borderColor: "border-[#1890FF]/20",
  },
  drawing: {
    label: "图纸",
    color: "text-[#722ED1]",
    bgColor: "bg-[#F9F0FF]",
    borderColor: "border-[#722ED1]/20",
  },
  equipment: {
    label: "设备",
    color: "text-[#13C2C2]",
    bgColor: "bg-[#E6FFFB]",
    borderColor: "border-[#13C2C2]/20",
  },
  issue: {
    label: "问题",
    color: "text-[#FA8C16]",
    bgColor: "bg-[#FFF7E6]",
    borderColor: "border-[#FA8C16]/20",
  },
};

// Highlight matching text
function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  
  const parts = text.split(new RegExp(`(${query})`, 'gi'));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={index} className="bg-[#FFE58F] text-[#1A1A1A] px-0.5 rounded">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  // Filters
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"relevance" | "date" | "priority">("relevance");
  const [showFilters, setShowFilters] = useState(false);

  // Hot searches
  const hotSearches = ["反应釜", "中石化", "焊接问题", "E-101", "压力容器", "DWG"];

  // Prepare search data from mockData
  const allSearchData = useMemo<SearchResult[]>(() => {
    const projects: SearchResult[] = mockProjects.map(p => ({
      id: `p-${p.id}`,
      originalId: p.id,
      type: "project",
      title: p.projectName,
      subtitle: p.customerName,
      description: `项目号：${p.productNumber}`,
      metadata: p.createdTime,
      badge: p.status,
      icon: <Folder className="w-4 h-4" />,
      timestamp: p.createdTime,
      priority: "medium",
    }));

    const drawings: SearchResult[] = mockDrawings.map(d => ({
      id: `d-${d.id}`,
      originalId: d.id,
      type: "drawing",
      title: `${d.equipmentName}图纸`,
      subtitle: d.drawingNumber,
      description: `位号：${d.equipmentPosition} | 项目：${d.projectName}`,
      metadata: d.createdTime,
      icon: <FileText className="w-4 h-4" />,
      timestamp: d.createdTime,
      priority: "medium",
    }));

    const issues: SearchResult[] = mockIssues.map(i => ({
      id: `i-${i.id}`,
      originalId: i.id,
      type: "issue",
      title: i.title,
      subtitle: i.issueNumber,
      description: i.description,
      metadata: i.issueType,
      badge: i.status,
      icon: <AlertTriangle className="w-4 h-4" />,
      timestamp: i.createdTime,
      priority: i.severity === "紧急" ? "high" : i.severity === "重要" ? "medium" : "low",
    }));

    return [...projects, ...drawings, ...issues];
  }, []);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        setRecentSearches([]);
      }
    }
  }, []);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Perform search
  useEffect(() => {
    if (debouncedQuery.trim()) {
      setIsSearching(true);
      
      // Simulate API delay
      setTimeout(() => {
        const query = debouncedQuery.toLowerCase();
        let results = allSearchData.filter((item) => {
          const searchableText = `${item.title} ${item.subtitle || ""} ${item.description || ""} ${item.metadata || ""}`.toLowerCase();
          const matchesQuery = searchableText.includes(query);
          const matchesType = selectedTypes.length === 0 || selectedTypes.includes(item.type);
          return matchesQuery && matchesType;
        });

        // Sort results
        if (sortBy === "date") {
          results.sort((a, b) => {
            const dateA = new Date(a.timestamp || "").getTime();
            const dateB = new Date(b.timestamp || "").getTime();
            return dateB - dateA;
          });
        } else if (sortBy === "priority") {
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          results.sort((a, b) => {
            const priorityA = priorityOrder[a.priority || "low"];
            const priorityB = priorityOrder[b.priority || "low"];
            return priorityB - priorityA;
          });
        }

        setSearchResults(results);
        setSelectedIndex(0);
        setIsSearching(false);
      }, 200);
    } else {
      setSearchResults([]);
      setSelectedIndex(0);
      setIsSearching(false);
    }
  }, [debouncedQuery, selectedTypes, sortBy, allSearchData]);

  useEffect(() => {
    if (!open) {
      setSearchQuery("");
      setSearchResults([]);
      setSelectedIndex(0);
      setSelectedTypes([]);
      setShowFilters(false);
    }
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, searchResults.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && searchResults.length > 0) {
      e.preventDefault();
      handleSelectResult(searchResults[selectedIndex]);
    } else if (e.key === "Escape") {
      onOpenChange(false);
    }
  };

  const handleSelectResult = (result: SearchResult) => {
    // Add to recent searches
    const newRecent = [searchQuery, ...recentSearches.filter((r) => r !== searchQuery)].slice(0, 10);
    setRecentSearches(newRecent);
    localStorage.setItem('recentSearches', JSON.stringify(newRecent));
    
    onOpenChange(false);
    console.log("Selected:", result);

    // Navigate based on type
    switch (result.type) {
      case "project":
        navigate(`/projects/${result.originalId}`);
        break;
      case "drawing":
        // Navigate to drawing search page with query
        navigate(`/drawings?q=${encodeURIComponent(result.subtitle || '')}`); 
        break;
      case "equipment":
        navigate(`/drawings?equipmentName=${encodeURIComponent(result.title)}`); 
        break;
      case "issue":
        // Navigate to issues page with query or id
        navigate(`/issues?id=${result.originalId}`); 
        break;
      default:
        break;
    }
  };

  const handleQuickAccess = (path: string) => {
    onOpenChange(false);
    navigate(path);
  };

  const handleRecentSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleDeleteRecentSearch = (query: string) => {
    const newRecent = recentSearches.filter((r) => r !== query);
    setRecentSearches(newRecent);
    localStorage.setItem('recentSearches', JSON.stringify(newRecent));
  };

  const handleClearAllRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const toggleTypeFilter = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // Group results by type
  const groupedResults = useMemo(() => {
    return searchResults.reduce((acc, result) => {
      if (!acc[result.type]) {
        acc[result.type] = [];
      }
      acc[result.type].push(result);
      return acc;
    }, {} as Record<string, SearchResult[]>);
  }, [searchResults]);

  // Search suggestions based on partial input
  const searchSuggestions = useMemo(() => {
    if (searchQuery.length < 2 || searchQuery.length > 20) return [];
    
    const suggestions = new Set<string>();
    allSearchData.forEach((item) => {
      const texts = [item.title, item.subtitle, item.metadata].filter(Boolean);
      texts.forEach((text) => {
        if (text && text.toLowerCase().includes(searchQuery.toLowerCase())) {
          suggestions.add(text);
        }
      });
    });
    
    return Array.from(suggestions).slice(0, 5);
  }, [searchQuery, allSearchData]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 gap-0 overflow-hidden bg-white" style={{ maxHeight: '85vh' }}>
        {/* Accessible Title and Description (visually hidden) */}
        <DialogTitle className="sr-only">全局搜索</DialogTitle>
        <DialogDescription className="sr-only">
          搜索项目、图纸、设备位号和问题。支持键盘导航，使用上下箭头选择结果，回车确认，ESC关闭。
        </DialogDescription>
        
        {/* Search Header */}
        <div className="border-b border-[#E8E8E8]">
          <div className="flex items-center gap-3 px-5 py-4">
            <Search className="w-5 h-5 text-[#999999]" />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(e: any) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="搜索项目、图纸、设备位号、问题编号..."
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-10 text-[15px] px-0"
            />
            {isSearching && (
              <div className="flex items-center gap-2 text-[#999999]" style={{ fontSize: '12px' }}>
                <div className="w-4 h-4 border-2 border-[#1890FF] border-t-transparent rounded-full animate-spin" />
                <span>搜索中...</span>
              </div>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "p-2 hover:bg-[#F5F7FA] rounded-lg transition-all flex items-center gap-1.5",
                showFilters && "bg-[#E6F7FF] text-[#1890FF]"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {selectedTypes.length > 0 && (
                <Badge className="h-4 px-1 text-[10px] bg-[#1890FF]">{selectedTypes.length}</Badge>
              )}
            </button>
            <button
              onClick={() => onOpenChange(false)}
              className="p-1.5 hover:bg-[#F5F7FA] rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-[#666666]" />
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="px-5 pb-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#666666]" />
                <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                  筛选条件
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {Object.entries(typeConfig).map(([type, config]) => (
                  <button
                    key={type}
                    onClick={() => toggleTypeFilter(type)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg transition-all border",
                      selectedTypes.includes(type)
                        ? cn(config.bgColor, config.color, config.borderColor, "shadow-sm")
                        : "bg-white border-[#E8E8E8] text-[#666666] hover:border-[#1890FF]/30"
                    )}
                    style={{ fontSize: '13px' }}
                  >
                    {config.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[#999999]" style={{ fontSize: '12px' }}>排序方式：</span>
                <div className="flex gap-2">
                  {[
                    { value: "relevance", label: "相关度" },
                    { value: "date", label: "日期" },
                    { value: "priority", label: "优先级" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSortBy(option.value as any)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg transition-all text-[12px]",
                        sortBy === option.value
                          ? "bg-[#1890FF] text-white"
                          : "bg-[#F5F7FA] text-[#666666] hover:bg-[#E8ECF0]"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Search Suggestions */}
          {searchQuery.length >= 2 && searchSuggestions.length > 0 && !debouncedQuery && (
            <div className="px-5 pb-3 border-t border-[#E8E8E8] pt-3 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#999999]" style={{ fontSize: '12px' }}>搜索建议：</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {searchSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setSearchQuery(suggestion)}
                    className="px-2.5 py-1 bg-[#F5F7FA] hover:bg-[#E6F7FF] hover:text-[#1890FF] rounded-lg text-[#666666] transition-all text-[12px]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Results or Recent Searches */}
        <ScrollArea className="flex-1" style={{ maxHeight: 'calc(85vh - 180px)' }}>
          {searchQuery.trim() && debouncedQuery ? (
            // Search Results
            <div className="p-3">
              {searchResults.length > 0 ? (
                <div className="space-y-4">
                  {Object.entries(groupedResults).map(([type, results]) => (
                    <div key={type}>
                      <div className="flex items-center gap-2 px-3 py-2 mb-1">
                        <span className={cn("font-semibold", typeConfig[type as keyof typeof typeConfig].color)} style={{ fontSize: '12px' }}>
                          {typeConfig[type as keyof typeof typeConfig].label}
                        </span>
                        <span className="text-[#999999]" style={{ fontSize: '12px' }}>
                          {results.length} 项结果
                        </span>
                      </div>
                      <div className="space-y-1">
                        {results.map((result, index) => {
                          const globalIndex = searchResults.indexOf(result);
                          const isSelected = globalIndex === selectedIndex;
                          return (
                            <button
                              key={result.id}
                              onClick={() => handleSelectResult(result)}
                              onMouseEnter={() => setSelectedIndex(globalIndex)}
                              className={cn(
                                "w-full text-left p-3 rounded-xl transition-all group relative overflow-hidden",
                                isSelected
                                  ? cn(
                                      typeConfig[result.type].bgColor,
                                      "shadow-md border",
                                      typeConfig[result.type].borderColor
                                    )
                                  : "hover:bg-[#F5F7FA]"
                              )}
                            >
                              <div className="flex items-start gap-3 relative z-10">
                                <div
                                  className={cn(
                                    "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110",
                                    isSelected
                                      ? cn("bg-white shadow-sm", typeConfig[result.type].color)
                                      : cn(typeConfig[result.type].bgColor, typeConfig[result.type].color)
                                  )}
                                >
                                  {result.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <div className="font-semibold text-[#1A1A1A] truncate" style={{ fontSize: '14px' }}>
                                      <HighlightText text={result.title} query={debouncedQuery} />
                                    </div>
                                    {result.badge && (
                                      <span
                                        className={cn(
                                          "px-2 py-0.5 rounded-full text-[10px] font-medium",
                                          result.badge === "进行中" || result.badge === "处理中"
                                            ? "bg-[#1890FF]/10 text-[#1890FF]"
                                            : result.badge === "已完成" || result.badge === "已解决" || result.badge === "已交付"
                                            ? "bg-[#52C41A]/10 text-[#52C41A]"
                                            : "bg-[#FA8C16]/10 text-[#FA8C16]"
                                        )}
                                      >
                                        {result.badge}
                                      </span>
                                    )}
                                    {result.priority === "high" && (
                                      <Badge className="h-4 px-1.5 text-[10px] bg-[#FF4D4F]">高优先级</Badge>
                                    )}
                                  </div>
                                  {result.subtitle && (
                                    <div className="text-[#666666] mb-1 truncate" style={{ fontSize: '13px' }}>
                                      <HighlightText text={result.subtitle} query={debouncedQuery} />
                                    </div>
                                  )}
                                  {result.description && (
                                    <div className="text-[#999999] truncate" style={{ fontSize: '12px' }}>
                                      <HighlightText text={result.description} query={debouncedQuery} />
                                    </div>
                                  )}
                                  {result.metadata && (
                                    <div className="flex items-center gap-1 mt-1.5 text-[#999999]" style={{ fontSize: '11px' }}>
                                      <Clock className="w-3 h-3" />
                                      <span>{result.metadata}</span>
                                    </div>
                                  )}
                                </div>
                                {isSelected && (
                                  <div className="flex items-center gap-1 text-[#999999]" style={{ fontSize: '11px' }}>
                                    <kbd className="px-1.5 py-0.5 bg-white/50 rounded text-[10px] font-medium border border-[#E8E8E8]">
                                      ↵
                                    </kbd>
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-[#F5F7FA] flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-[#999999]" />
                  </div>
                  <div className="text-[#666666] mb-1" style={{ fontSize: '15px' }}>
                    未找到相关结果
                  </div>
                  <div className="text-[#999999] mb-4" style={{ fontSize: '13px' }}>
                    请尝试其他关键词或调整筛选条件
                  </div>
                  {selectedTypes.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedTypes([])}
                      className="rounded-lg"
                    >
                      清除筛选条件
                    </Button>
                  )}
                </div>
              )}
            </div>
          ) : (
            // Recent Searches and Tips
            <div className="p-5 space-y-6">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-[#999999]" />
                      <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                        最近搜索
                      </span>
                    </div>
                    <button
                      onClick={handleClearAllRecent}
                      className="text-[#999999] hover:text-[#FF4D4F] transition-colors text-[12px]"
                    >
                      清除全部
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search, index) => (
                      <div
                        key={index}
                        className="group flex items-center gap-1 px-3 py-1.5 bg-[#F5F7FA] hover:bg-[#E8ECF0] rounded-lg transition-colors"
                      >
                        <button
                          onClick={() => handleRecentSearch(search)}
                          className="text-[#666666] text-[13px]"
                        >
                          {search}
                        </button>
                        <button
                          onClick={() => handleDeleteRecentSearch(search)}
                          className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-[#FF4D4F] transition-all"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hot Searches */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-[#FA8C16]" />
                  <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                    热门搜索
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hotSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleRecentSearch(search)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#FFF7E6] to-[#FFE7BA] hover:from-[#FFE7BA] hover:to-[#FFD591] rounded-lg text-[#FA8C16] transition-all border border-[#FA8C16]/20"
                      style={{ fontSize: '13px' }}
                    >
                      {index < 3 && <Star className="w-3 h-3 fill-current" />}
                      {search}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Access */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-[#999999]" />
                  <span className="text-[#666666] font-medium" style={{ fontSize: '13px' }}>
                    快速访问
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "所有项目", icon: <Folder className="w-4 h-4" />, color: "text-[#1890FF]", bgColor: "bg-[#E6F7FF]", count: mockProjects.length },
                    { label: "图纸库", icon: <FileText className="w-4 h-4" />, color: "text-[#722ED1]", bgColor: "bg-[#F9F0FF]", count: mockDrawings.length },
                    { label: "设备台账", icon: <Database className="w-4 h-4" />, color: "text-[#13C2C2]", bgColor: "bg-[#E6FFFB]", count: "36" },
                    { label: "问题列表", icon: <AlertTriangle className="w-4 h-4" />, color: "text-[#FA8C16]", bgColor: "bg-[#FFF7E6]", count: mockIssues.length },
                  ].map((item, index) => (
                    <button
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F5F7FA] transition-colors text-left group border border-transparent hover:border-[#E8E8E8]"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", item.bgColor, item.color)}>
                          {item.icon}
                        </div>
                        <span className="text-[#1A1A1A] font-medium group-hover:text-[#1890FF] transition-colors" style={{ fontSize: '14px' }}>
                          {item.label}
                        </span>
                      </div>
                      <Badge variant="secondary" className="text-[11px]">{item.count}</Badge>
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Tips */}
              <div className="bg-gradient-to-br from-[#F0F5FF] to-[#E6F0FF] rounded-xl p-4 border border-[#1890FF]/20">
                <div className="flex items-start gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-[#1890FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-bold" style={{ fontSize: '11px' }}>?</span>
                  </div>
                  <div>
                    <div className="text-[#1890FF] font-semibold mb-1" style={{ fontSize: '13px' }}>
                      搜索技巧
                    </div>
                    <ul className="text-[#666666] space-y-1" style={{ fontSize: '12px' }}>
                      <li>• 输入项目名称、客户名称搜索项目</li>
                      <li>• 输入设备位号（如 E-101）搜索设备</li>
                      <li>• 输入问题编号（如 ISS-2025-001）搜索问题</li>
                      <li>• 支持模糊搜索，输入部分关键词即可</li>
                      <li>• 使用筛选条件快速定位目标内容</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-[#E8E8E8] bg-[#FAFBFC]">
          <div className="flex items-center gap-4 text-[#999999]" style={{ fontSize: '11px' }}>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded text-[10px] font-medium border border-[#E8E8E8]">↑</kbd>
              <kbd className="px-1.5 py-0.5 bg-white rounded text-[10px] font-medium border border-[#E8E8E8]">↓</kbd>
              <span>导航</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded text-[10px] font-medium border border-[#E8E8E8]">↵</kbd>
              <span>选择</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded text-[10px] font-medium border border-[#E8E8E8]">ESC</kbd>
              <span>关闭</span>
            </div>
          </div>
          {searchResults.length > 0 && (
            <div className="flex items-center gap-3">
              <div className="text-[#999999]" style={{ fontSize: '11px' }}>
                找到 <span className="font-semibold text-[#1890FF]">{searchResults.length}</span> 项结果
              </div>
              {selectedTypes.length > 0 && (
                <div className="text-[#999999]" style={{ fontSize: '11px' }}>
                  已筛选 <span className="font-semibold text-[#1890FF]">{selectedTypes.length}</span> 个类型
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

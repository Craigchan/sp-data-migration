import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Calendar,
  Target,
  BarChart3,
  FileText,
  Download,
  Filter,
  Search
} from 'lucide-react';

interface PolicyEvaluation {
  id: string;
  policyTitle: string;
  policyNumber: string;
  publishDate: string;
  evaluationPeriod: string;
  overallScore: number;
  kpiCompletion: {
    completed: number;
    total: number;
    rate: number;
  };
  status: 'excellent' | 'good' | 'average' | 'poor';
  lastEvaluated: string;
  evaluator: string;
}

const mockEvaluations: PolicyEvaluation[] = [
  {
    id: 'EVAL001',
    policyTitle: '关于推动XX区夜间经济发展的指导意见',
    policyNumber: '苏商办发[2025]123号',
    publishDate: '2025-08-20',
    evaluationPeriod: '2025年Q3',
    overallScore: 85,
    kpiCompletion: {
      completed: 3,
      total: 4,
      rate: 75
    },
    status: 'good',
    lastEvaluated: '2025-10-15',
    evaluator: '张评估员'
  },
  {
    id: 'EVAL002',
    policyTitle: '促进新能源汽车消费实施方案',
    policyNumber: '苏商办发[2025]156号',
    publishDate: '2025-09-10',
    evaluationPeriod: '2025年Q3',
    overallScore: 92,
    kpiCompletion: {
      completed: 5,
      total: 5,
      rate: 100
    },
    status: 'excellent',
    lastEvaluated: '2025-10-20',
    evaluator: '李评估员'
  },
  {
    id: 'EVAL003',
    policyTitle: '支持中小微企业发展若干措施',
    policyNumber: '苏商办发[2025]134号',
    publishDate: '2025-07-15',
    evaluationPeriod: '2025年Q3',
    overallScore: 68,
    kpiCompletion: {
      completed: 2,
      total: 5,
      rate: 40
    },
    status: 'average',
    lastEvaluated: '2025-10-18',
    evaluator: '王评估员'
  },
  {
    id: 'EVAL004',
    policyTitle: '促进文化旅游消费行动计划',
    policyNumber: '苏商办发[2025]145号',
    publishDate: '2025-08-05',
    evaluationPeriod: '2025年Q3',
    overallScore: 78,
    kpiCompletion: {
      completed: 4,
      total: 6,
      rate: 67
    },
    status: 'good',
    lastEvaluated: '2025-10-22',
    evaluator: '赵评估员'
  }
];

const statusConfig = {
  excellent: {
    label: '优秀',
    color: 'bg-green-100 text-green-800',
    icon: TrendingUp,
    scoreColor: 'text-green-600'
  },
  good: {
    label: '良好',
    color: 'bg-blue-100 text-blue-800',
    icon: TrendingUp,
    scoreColor: 'text-blue-600'
  },
  average: {
    label: '一般',
    color: 'bg-yellow-100 text-yellow-800',
    icon: Minus,
    scoreColor: 'text-yellow-600'
  },
  poor: {
    label: '较差',
    color: 'bg-red-100 text-red-800',
    icon: TrendingDown,
    scoreColor: 'text-red-600'
  }
};

export default function PolicyEvaluation() {
  const [evaluations, setEvaluations] = useState<PolicyEvaluation[]>(mockEvaluations);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const periods = ['all', '2025年Q1', '2025年Q2', '2025年Q3', '2025年Q4'];
  const statuses = ['all', 'excellent', 'good', 'average', 'poor'];

  const filteredEvaluations = evaluations.filter(evaluation => {
    const matchesSearch = evaluation.policyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         evaluation.policyNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPeriod = selectedPeriod === 'all' || evaluation.evaluationPeriod === selectedPeriod;
    const matchesStatus = selectedStatus === 'all' || evaluation.status === selectedStatus;
    return matchesSearch && matchesPeriod && matchesStatus;
  });

  const handleNewEvaluation = () => {
    // TODO: Implement new evaluation creation
    console.log('Create new evaluation');
  };

  const handleViewDetails = (evaluation: PolicyEvaluation) => {
    // TODO: Implement evaluation details view
    console.log('View evaluation details:', evaluation);
  };

  const handleExportReport = (evaluation: PolicyEvaluation) => {
    // TODO: Implement evaluation report export
    console.log('Export evaluation report:', evaluation);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">政策效果评估</h1>
          <p className="text-gray-600">对已发布政策的执行效果进行量化评估和分析</p>
        </div>
        <Button 
          onClick={handleNewEvaluation}
          className="bg-red-600 hover:bg-red-700"
        >
          <BarChart3 className="h-4 w-4 mr-2" />
          新建评估
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索政策名称或文号..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <select
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
              >
                {periods.map(period => (
                  <option key={period} value={period}>
                    {period === 'all' ? '全部时期' : period}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <select
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">全部状态</option>
                <option value="excellent">优秀</option>
                <option value="good">良好</option>
                <option value="average">一般</option>
                <option value="poor">较差</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evaluation Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEvaluations.map(evaluation => {
          const statusInfo = statusConfig[evaluation.status];
          const StatusIcon = statusInfo.icon;
          
          return (
            <Card key={evaluation.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-gray-900 leading-tight">
                      {evaluation.policyTitle}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {evaluation.policyNumber}
                    </CardDescription>
                  </div>
                  <Badge className={statusInfo.color}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusInfo.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Overall Score */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <Target className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="text-sm font-medium text-gray-700">综合评分</span>
                    </div>
                    <div className={`text-2xl font-bold ${statusInfo.scoreColor}`}>
                      {evaluation.overallScore}
                      <span className="text-sm text-gray-500 ml-1">/100</span>
                    </div>
                  </div>

                  {/* KPI Completion */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">KPI完成度</span>
                      <span className="font-medium">
                        {evaluation.kpiCompletion.completed}/{evaluation.kpiCompletion.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${evaluation.kpiCompletion.rate}%` }}
                      />
                    </div>
                    <div className="text-right text-sm text-gray-600">
                      {evaluation.kpiCompletion.rate}%
                    </div>
                  </div>

                  {/* Basic Info */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>发布日期: {evaluation.publishDate}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      <span>评估期: {evaluation.evaluationPeriod}</span>
                    </div>
                  </div>

                  {/* Evaluator Info */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                    <div className="text-sm text-gray-600">
                      <span>评估人: {evaluation.evaluator}</span>
                      <span className="ml-4">评估时间: {evaluation.lastEvaluated}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(evaluation)}
                      className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      查看详情
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExportReport(evaluation)}
                      className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      导出报告
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredEvaluations.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无评估数据</h3>
            <p className="text-gray-600 mb-4">没有找到符合条件的政策评估，请尝试调整筛选条件</p>
            <Button 
              onClick={handleNewEvaluation}
              className="bg-red-600 hover:bg-red-700"
            >
              <Target className="h-4 w-4 mr-2" />
              创建新评估
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
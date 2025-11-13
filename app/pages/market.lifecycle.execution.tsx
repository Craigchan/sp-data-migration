import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Progress } from '~/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '~/components/ui/dialog';
import { Alert, AlertDescription } from '~/components/ui/alert';
import { cn } from '~/lib/utils';
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  BarChart3, 
  MapPin, 
  AlertTriangle, 
  AlertCircle,
  Play,
  Pause,
  Eye,
  Send,
  FileText,
  Download,
  RefreshCw,
  Settings,
  Users,
  ShoppingCart,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface KPIData {
  gmv: {
    current: number;
    today_increase: number;
    target: number;
    gap: number;
  };
  fiscal_consumption: {
    current: number;
    today_increase: number;
  };
  leverage: {
    current: number;
    yesterday: number;
    change: number;
  };
  completion_rate: {
    current: number;
    target: number;
    gap: number;
  };
}

interface TrendData {
  time: string;
  gmv: number;
}

interface HeatmapData {
  area_id: string;
  area_name: string;
  latitude: number;
  longitude: number;
  gmv: number;
  merchant_count: number;
  transaction_count: number;
  heat_level: string;
}

interface AlertData {
  alert_id: string;
  risk_level: 'high' | 'medium' | 'low';
  risk_type: string;
  description: string;
  target_type: 'merchant' | 'user';
  target_id: string;
  target_name: string;
  create_time: string;
  status: 'pending' | 'handled' | 'ignored';
}

interface MerchantRankData {
  rank: number;
  merchant_id: string;
  merchant_name: string;
  gmv: number;
  transaction_count: number;
  user_count: number;
}

interface TransactionData {
  transaction_id: string;
  merchant_name: string;
  user_id: string;
  amount: number;
  benefit_amount: number;
  create_time: string;
}

const mockKPIData: KPIData = {
  gmv: {
    current: 25300000,
    today_increase: 800000,
    target: 50000000,
    gap: 24700000
  },
  fiscal_consumption: {
    current: 4150000,
    today_increase: 150000
  },
  leverage: {
    current: 6.1,
    yesterday: 5.9,
    change: 0.2
  },
  completion_rate: {
    current: 0.506,
    target: 1.0,
    gap: 0.494
  }
};

const mockTrendData: TrendData[] = [
  { time: '00:00', gmv: 50000 },
  { time: '01:00', gmv: 30000 },
  { time: '02:00', gmv: 20000 },
  { time: '03:00', gmv: 15000 },
  { time: '04:00', gmv: 25000 },
  { time: '05:00', gmv: 35000 },
  { time: '06:00', gmv: 45000 },
  { time: '07:00', gmv: 65000 },
  { time: '08:00', gmv: 85000 },
  { time: '09:00', gmv: 120000 },
  { time: '10:00', gmv: 180000 },
  { time: '11:00', gmv: 250000 },
  { time: '12:00', gmv: 850000 },
  { time: '13:00', gmv: 750000 },
  { time: '14:00', gmv: 650000 },
  { time: '15:00', gmv: 550000 },
  { time: '16:00', gmv: 480000 },
  { time: '17:00', gmv: 520000 },
  { time: '18:00', gmv: 680000 },
  { time: '19:00', gmv: 720000 },
  { time: '20:00', gmv: 650000 },
  { time: '21:00', gmv: 580000 },
  { time: '22:00', gmv: 420000 },
  { time: '23:00', gmv: 320000 }
];

const mockHeatmapData: HeatmapData[] = [
  {
    area_id: 'area_001',
    area_name: '姑苏区',
    latitude: 31.3,
    longitude: 120.6,
    gmv: 5020000,
    merchant_count: 85,
    transaction_count: 12500,
    heat_level: '超热区'
  },
  {
    area_id: 'area_002',
    area_name: '工业园区',
    latitude: 31.28,
    longitude: 120.68,
    gmv: 4580000,
    merchant_count: 72,
    transaction_count: 11200,
    heat_level: '热区'
  },
  {
    area_id: 'area_003',
    area_name: '高新区',
    latitude: 31.25,
    longitude: 120.58,
    gmv: 3150000,
    merchant_count: 58,
    transaction_count: 8900,
    heat_level: '温区'
  },
  {
    area_id: 'area_004',
    area_name: '相城区',
    latitude: 31.35,
    longitude: 120.62,
    gmv: 2180000,
    merchant_count: 42,
    transaction_count: 6500,
    heat_level: '冷区'
  },
  {
    area_id: 'area_005',
    area_name: '吴中区',
    latitude: 31.22,
    longitude: 120.65,
    gmv: 1890000,
    merchant_count: 38,
    transaction_count: 5800,
    heat_level: '冷区'
  }
];

const mockAlerts: AlertData[] = [
  {
    alert_id: 'alert_001',
    risk_level: 'high',
    risk_type: '小额高频交易',
    description: '海底捞(中心广场店) 疑似小额高频交易，10分钟内产生15笔100-101元订单',
    target_type: 'merchant',
    target_id: 'merchant_12345',
    target_name: '海底捞(中心广场店)',
    create_time: '2025-12-15 09:45:00',
    status: 'pending'
  },
  {
    alert_id: 'alert_002',
    risk_level: 'medium',
    risk_type: '单设备多商户核销',
    description: '单设备(ID: fa23***)短时间内在3家不同商户核销，疑似职业羊毛党',
    target_type: 'user',
    target_id: 'user_67890',
    target_name: '用户fa23***',
    create_time: '2025-12-15 09:30:00',
    status: 'pending'
  },
  {
    alert_id: 'alert_003',
    risk_level: 'low',
    risk_type: '异常退款',
    description: '星巴克(观前街店) 连续出现3笔退款，金额均为满减券面值',
    target_type: 'merchant',
    target_id: 'merchant_67890',
    target_name: '星巴克(观前街店)',
    create_time: '2025-12-15 08:15:00',
    status: 'pending'
  }
];

const mockMerchantRank: MerchantRankData[] = [
  {
    rank: 1,
    merchant_id: 'merchant_001',
    merchant_name: '山姆会员商店',
    gmv: 502000,
    transaction_count: 1250,
    user_count: 980
  },
  {
    rank: 2,
    merchant_id: 'merchant_002',
    merchant_name: '苏州中心商场',
    gmv: 458000,
    transaction_count: 1180,
    user_count: 920
  },
  {
    rank: 3,
    merchant_id: 'merchant_003',
    merchant_name: '东方之门',
    gmv: 331000,
    transaction_count: 850,
    user_count: 680
  },
  {
    rank: 4,
    merchant_id: 'merchant_004',
    merchant_name: '观前街商圈',
    gmv: 298000,
    transaction_count: 720,
    user_count: 580
  },
  {
    rank: 5,
    merchant_id: 'merchant_005',
    merchant_name: '圆融时代广场',
    gmv: 275000,
    transaction_count: 680,
    user_count: 520
  }
];

const mockTransactions: TransactionData[] = [
  {
    transaction_id: 'trans_001',
    merchant_name: '海底捞(中心广场店)',
    user_id: 'user_12345',
    amount: 100.5,
    benefit_amount: 20,
    create_time: '2025-12-15 09:35:12'
  },
  {
    transaction_id: 'trans_002',
    merchant_name: '海底捞(中心广场店)',
    user_id: 'user_12346',
    amount: 101,
    benefit_amount: 20,
    create_time: '2025-12-15 09:36:45'
  },
  {
    transaction_id: 'trans_003',
    merchant_name: '海底捞(中心广场店)',
    user_id: 'user_12347',
    amount: 100.8,
    benefit_amount: 20,
    create_time: '2025-12-15 09:37:23'
  }
];

export default function ActivityExecutionMonitoring() {
  const [kpiData, setKpiData] = useState<KPIData>(mockKPIData);
  const [alerts, setAlerts] = useState<AlertData[]>(mockAlerts);
  const [selectedAlert, setSelectedAlert] = useState<AlertData | null>(null);
  const [showTransactionDialog, setShowTransactionDialog] = useState(false);
  const [showInterventionDialog, setShowInterventionDialog] = useState(false);
  const [interventionType, setInterventionType] = useState<string>('');
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  // 自动刷新功能
  useEffect(() => {
    if (!isAutoRefresh) return;
    
    const interval = setInterval(() => {
      setLastUpdateTime(new Date());
      // 模拟数据更新
      setKpiData(prev => ({
        ...prev,
        gmv: {
          ...prev.gmv,
          current: prev.gmv.current + Math.floor(Math.random() * 10000),
          today_increase: prev.gmv.today_increase + Math.floor(Math.random() * 5000)
        },
        fiscal_consumption: {
          ...prev.fiscal_consumption,
          current: prev.fiscal_consumption.current + Math.floor(Math.random() * 2000),
          today_increase: prev.fiscal_consumption.today_increase + Math.floor(Math.random() * 1000)
        }
      }));
    }, 60000); // 每分钟刷新一次

    return () => clearInterval(interval);
  }, [isAutoRefresh]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 100000000) {
      return (num / 100000000).toFixed(1) + '亿';
    } else if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万';
    }
    return num.toString();
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'medium': return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case 'low': return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const handleAlertAction = (action: string, alert: AlertData) => {
    setSelectedAlert(alert);
    
    switch (action) {
      case 'view_transactions':
        setShowTransactionDialog(true);
        break;
      case 'suspend_merchant':
        // 暂停商户核销逻辑
        alert(`已暂停商户 ${alert.target_name} 的核销权限`);
        break;
      case 'freeze_user':
        // 冻结用户逻辑
        alert(`已冻结用户 ${alert.target_name} 的账号`);
        break;
      case 'mark_watch':
        // 标记观察逻辑
        alert(`已将 ${alert.target_name} 加入重点观察名单`);
        break;
    }
  };

  const handleIntervention = (type: string) => {
    setInterventionType(type);
    setShowInterventionDialog(true);
  };

  const KPICard = ({ title, value, increase, target, unit, icon: Icon }: any) => (
    <Card className="border-red-200 bg-gradient-to-br from-white to-red-50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className="h-4 w-4 text-red-600" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-red-700">
          {typeof value === 'number' ? formatNumber(value) : value}
          {unit && <span className="text-lg ml-1">{unit}</span>}
        </div>
        {increase !== undefined && (
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-green-600 flex items-center">
              <ArrowUpRight className="h-3 w-3" />
              {formatNumber(increase)}
            </span>
            <span className="text-gray-500">今日</span>
          </div>
        )}
        {target !== undefined && (
          <div className="mt-2">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>目标完成率</span>
              <span>{((value / target) * 100).toFixed(1)}%</span>
            </div>
            <Progress value={(value / target) * 100} className="h-2 bg-red-100" />
            {target - value > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                距目标还差 {formatNumber(target - value)}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* 页面标题和控制区 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">活动执行与监控</h1>
          <p className="text-gray-600">姑苏八点半·冬日暖心消费季</p>
          <Badge variant="outline" className="border-green-200 text-green-700 mt-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            进行中
          </Badge>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-sm text-gray-500">
            数据更新时间: {lastUpdateTime.toLocaleString('zh-CN')}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAutoRefresh(!isAutoRefresh)}
            className={cn(
              "border-red-200 text-red-700 hover:bg-red-50",
              isAutoRefresh && "bg-red-50"
            )}
          >
            <RefreshCw className={cn("h-4 w-4 mr-1", isAutoRefresh && "animate-spin")} />
            {isAutoRefresh ? '自动刷新中' : '手动刷新'}
          </Button>
          <Button variant="outline" size="sm" className="border-red-200 text-red-700 hover:bg-red-50">
            <Download className="h-4 w-4 mr-1" />
            数据导出
          </Button>
          <Button 
            onClick={() => handleIntervention('general')}
            className="bg-red-600 hover:bg-red-700"
          >
            <Settings className="h-4 w-4 mr-1" />
            活动干预
          </Button>
        </div>
      </div>

      {/* 顶部核心KPI区 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="核销总额(GMV)"
          value={kpiData.gmv.current}
          increase={kpiData.gmv.today_increase}
          target={kpiData.gmv.target}
          unit="元"
          icon={TrendingUp}
        />
        <KPICard
          title="财政资金消耗"
          value={kpiData.fiscal_consumption.current}
          increase={kpiData.fiscal_consumption.today_increase}
          unit="元"
          icon={DollarSign}
        />
        <KPICard
          title="活动拉动杠杆"
          value={kpiData.leverage.current}
          increase={kpiData.leverage.change}
          unit="倍"
          icon={BarChart3}
        />
        <KPICard
          title="目标完成率"
          value={`${(kpiData.completion_rate.current * 100).toFixed(1)}%`}
          target={kpiData.completion_rate.target * 100}
          unit="%"
          icon={Target}
        />
      </div>

      {/* 中部趋势图与地图区 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 实时核销趋势图 */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-700">实时核销趋势 (今日)</CardTitle>
            <CardDescription>分钟级核销金额变化</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#666"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="#666"
                    fontSize={12}
                    tickFormatter={(value) => `${value / 10000}万`}
                  />
                  <Tooltip 
                    formatter={(value: any) => [`${formatCurrency(value)}`, '核销金额']}
                    labelStyle={{ color: '#666' }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="gmv" 
                    stroke="#dc2626" 
                    strokeWidth={3}
                    dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#dc2626', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>当前最高峰: 12:30 (85万)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>当前最低谷: 03:15 (2万)</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 核销热力地图 */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-700">核销热力地图 (全市)</CardTitle>
            <CardDescription>各区域核销热度分布</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-gray-100 rounded-lg flex items-center justify-center relative">
              {/* 模拟地图热力图 */}
              <div className="text-center">
                <MapPin className="h-12 w-12 text-red-600 mx-auto mb-2" />
                <p className="text-gray-600 mb-4">GIS地图热力图</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {mockHeatmapData.map((area, index) => (
                    <div 
                      key={area.area_id}
                      className={cn(
                        "p-2 rounded cursor-pointer transition-colors",
                        area.heat_level === '超热区' && 'bg-red-200 text-red-800',
                        area.heat_level === '热区' && 'bg-orange-200 text-orange-800',
                        area.heat_level === '温区' && 'bg-yellow-200 text-yellow-800',
                        area.heat_level === '冷区' && 'bg-blue-200 text-blue-800'
                      )}
                      onClick={() => {
                        // 显示区域详情
                        alert(`${area.area_name}: GMV ${formatCurrency(area.gmv)}, 商户${area.merchant_count}家, 交易${area.transaction_count}笔`);
                      }}
                    >
                      <div className="font-medium">{area.area_name}</div>
                      <div>{formatCurrency(area.gmv)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-400 rounded"></div>
                <span>冷区 (0-200万)</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                <span>温区 (200-350万)</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-orange-400 rounded"></div>
                <span>热区 (350-500万)</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-400 rounded"></div>
                <span>超热区 (500万+)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 下部预警与排行榜区 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 实时预警列表 */}
        <Card className="border-red-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-red-700">实时预警 (最近1小时)</CardTitle>
                <CardDescription>风控引擎实时监测结果</CardDescription>
              </div>
              <Badge variant="outline" className="border-red-200 text-red-700">
                {alerts.filter(a => a.status === 'pending').length} 条待处理
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {alerts.map((alert) => (
                <Alert 
                  key={alert.alert_id}
                  className={cn(
                    "border-l-4",
                    alert.risk_level === 'high' && 'border-red-500 bg-red-50',
                    alert.risk_level === 'medium' && 'border-orange-500 bg-orange-50',
                    alert.risk_level === 'low' && 'border-yellow-500 bg-yellow-50'
                  )}
                >
                  <div className="flex items-start space-x-3">
                    {getRiskIcon(alert.risk_level)}
                    <div className="flex-1">
                      <AlertDescription className="text-sm">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge 
                            variant="outline" 
                            className={cn(
                              "text-xs",
                              alert.risk_level === 'high' && 'border-red-200 text-red-700',
                              alert.risk_level === 'medium' && 'border-orange-200 text-orange-700',
                              alert.risk_level === 'low' && 'border-yellow-200 text-yellow-700'
                            )}
                          >
                            {alert.risk_level === 'high' ? '高风险' : 
                             alert.risk_level === 'medium' ? '中风险' : '低风险'}
                          </Badge>
                          <span className="text-gray-500 text-xs">
                            {new Date(alert.create_time).toLocaleString('zh-CN')}
                          </span>
                        </div>
                        <div className="font-medium text-gray-900 mb-2">
                          {alert.target_name} - {alert.risk_type}
                        </div>
                        <div className="text-gray-700 mb-3">
                          {alert.description}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAlertAction('view_transactions', alert)}
                            className="border-red-200 text-red-700 hover:bg-red-50"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            查看流水
                          </Button>
                          {alert.target_type === 'merchant' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleAlertAction('suspend_merchant', alert)}
                              className="border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <Pause className="h-3 w-3 mr-1" />
                              暂停核销
                            </Button>
                          )}
                          {alert.target_type === 'user' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleAlertAction('freeze_user', alert)}
                              className="border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <Play className="h-3 w-3 mr-1" />
                              冻结用户
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAlertAction('mark_watch', alert)}
                            className="border-gray-200 text-gray-700 hover:bg-gray-50"
                          >
                            <Settings className="h-3 w-3 mr-1" />
                            标记观察
                          </Button>
                        </div>
                      </AlertDescription>
                    </div>
                  </div>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 商户核销排行榜 */}
        <Card className="border-red-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-red-700">商户核销排行榜 (今日)</CardTitle>
                <CardDescription>核销金额TOP5商户</CardDescription>
              </div>
              <Users className="h-5 w-5 text-red-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockMerchantRank.map((merchant) => (
                <div 
                  key={merchant.merchant_id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                  onClick={() => {
                    alert(`${merchant.merchant_name} 详情：\n核销金额：${formatCurrency(merchant.gmv)}\n交易笔数：${merchant.transaction_count}笔\n参与用户：${merchant.user_count}人`);
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-white font-bold",
                      merchant.rank === 1 && 'bg-yellow-500',
                      merchant.rank === 2 && 'bg-gray-400',
                      merchant.rank === 3 && 'bg-orange-600',
                      merchant.rank > 3 && 'bg-blue-500'
                    )}>
                      {merchant.rank}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{merchant.merchant_name}</div>
                      <div className="text-sm text-gray-500">
                        {merchant.transaction_count}笔交易 · {merchant.user_count}用户
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-red-700">{formatCurrency(merchant.gmv)}</div>
                    <div className="text-xs text-gray-500">核销金额</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button 
                variant="outline" 
                className="w-full border-red-200 text-red-700 hover:bg-red-50"
                onClick={() => alert('查看更多商户排行榜功能开发中...')}
              >
                查看更多排名
                <BarChart3 className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 交易流水详情对话框 */}
      <Dialog open={showTransactionDialog} onOpenChange={setShowTransactionDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-red-700">交易流水详情</DialogTitle>
            <DialogDescription>
              {selectedAlert?.target_name} - {selectedAlert?.risk_type}
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-96 overflow-y-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-2">交易时间</th>
                  <th className="text-left p-2">用户ID</th>
                  <th className="text-left p-2">交易金额</th>
                  <th className="text-left p-2">优惠金额</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((transaction) => (
                  <tr key={transaction.transaction_id} className="border-b border-gray-100">
                    <td className="p-2">{transaction.create_time}</td>
                    <td className="p-2">{transaction.user_id}</td>
                    <td className="p-2 text-red-700 font-medium">{formatCurrency(transaction.amount)}</td>
                    <td className="p-2 text-green-600">{formatCurrency(transaction.benefit_amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowTransactionDialog(false)}
              className="border-red-200 text-red-700 hover:bg-red-50"
            >
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 活动干预对话框 */}
      <Dialog open={showInterventionDialog} onOpenChange={setShowInterventionDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-red-700">活动干预操作</DialogTitle>
            <DialogDescription>
              选择合适的干预措施来优化活动效果
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                onClick={() => handleIntervention('issue_benefit')}
                className="h-20 bg-gradient-to-br from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-700 border border-red-200"
              >
                <Send className="h-6 w-6 mb-2" />
                <div className="text-sm font-medium">增发优惠券</div>
              </Button>
              <Button
                onClick={() => handleIntervention('push_notification')}
                className="h-20 bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 text-orange-700 border border-orange-200"
              >
                <AlertTriangle className="h-6 w-6 mb-2" />
                <div className="text-sm font-medium">推送提醒</div>
              </Button>
              <Button
                onClick={() => handleIntervention('update_announcement')}
                className="h-20 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-blue-700 border border-blue-200"
              >
                <FileText className="h-6 w-6 mb-2" />
                <div className="text-sm font-medium">修改公告</div>
              </Button>
            </div>
            <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
              <p><strong>操作说明：</strong></p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>增发优惠券：需要走简易审批流程，审批通过后自动执行</li>
                <li>推送提醒：向特定用户群体发送消息提醒，提升参与度</li>
                <li>修改公告：更新活动规则或发布重要通知</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowInterventionDialog(false)}
              className="border-red-200 text-red-700 hover:bg-red-50"
            >
              取消
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
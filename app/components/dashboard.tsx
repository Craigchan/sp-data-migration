import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs"
import { cn } from "~/lib/utils"
import { 
  BarChart, 
  Users, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  AlertCircle,
  ShoppingCart,
  Building
} from "lucide-react"
import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  Legend,
  Bar,
  Line
} from "recharts"

interface DashboardStats {
  budgetTotal: number
  budgetConsumed: number
  merchantsCount: number
  gmvTotal: number
  conversionRate: number
  budgetProgress: number
  merchantsChange: number
  gmvChange: number
  conversionChange: number
}

interface DashboardChartData {
  date: string
  amount: number
  count: number
}

interface RecentActivity {
  id: string
  type: 'policy' | 'merchant' | 'user' | 'alert'
  title: string
  description: string
  time: string
  status: 'success' | 'warning' | 'error' | 'info'
}

interface TaskItem {
  id: string
  category: '待我处理' | '我发起的' | '我已处理'
  type: '政策审批' | '活动审批' | '凭证审核'
  title: string
  from: string
  time: string
  actionHref: string
}

const mockStats: DashboardStats = {
  budgetTotal: 300000000,
  budgetConsumed: 125000000,
  merchantsCount: 8520,
  gmvTotal: 750000000,
  conversionRate: 85,
  budgetProgress: 41.6,
  merchantsChange: 120,
  gmvChange: 5000000,
  conversionChange: -2
}

const mockChart30Days: DashboardChartData[] = Array.from({ length: 30 }).map((_, i) => {
  const day = i + 1
  return {
    date: `${day}`,
    amount: 10000000 + Math.round(Math.sin(i / 3) * 1500000) + Math.round(Math.random() * 500000),
    count: 800 + Math.round(Math.cos(i / 4) * 120) + Math.round(Math.random() * 60)
  }
})

const mockChart7Days: DashboardChartData[] = mockChart30Days.slice(-7)

const mockActivities: RecentActivity[] = [
  {
    id: '1',
    type: 'policy',
    title: '新春消费促进政策发布',
    description: '面向全区的消费补贴政策已正式发布，预计带动消费增长15%',
    time: '2小时前',
    status: 'success'
  },
  {
    id: '2',
    type: 'merchant',
    title: '新增商户入驻申请',
    description: '苏州中心商圈15家新商户提交入驻申请，涉及餐饮、零售等行业',
    time: '4小时前',
    status: 'info'
  },
  {
    id: '3',
    type: 'alert',
    title: '消费异常预警',
    description: '检测到吴中区某商圈消费数据异常下降，降幅达23%',
    time: '6小时前',
    status: 'warning'
  },
  {
    id: '4',
    type: 'user',
    title: '用户活跃度提升',
    description: '本周用户活跃度较上周提升8.2%，主要来源于年轻用户群体',
    time: '1天前',
    status: 'success'
  }
]

const mockTasks: TaskItem[] = [
  {
    id: 't1',
    category: '待我处理',
    type: '政策审批',
    title: '关于促进冬季冰雪消费的指导意见 (V2.1)',
    from: '张三',
    time: '2小时前',
    actionHref: '/policy'
  },
  {
    id: 't2',
    category: '待我处理',
    type: '活动审批',
    title: '2025年货节活动立项申请',
    from: '李四',
    time: '昨天',
    actionHref: '/market'
  },
  {
    id: 't3',
    category: '待我处理',
    type: '凭证审核',
    title: '国庆汽车补贴-吴先生-发票与合格证审核',
    from: '系统',
    time: '3天前',
    actionHref: '/finance'
  }
]

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

function formatNumber(num: number): string {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString('zh-CN')
}

export function DashboardStatsCards() {
  const stats = [
    {
      title: "财政资金消耗进度",
      value: `${formatCurrency(mockStats.budgetConsumed)} / ${formatCurrency(mockStats.budgetTotal)}`,
      change: `${mockStats.budgetProgress}%`,
      icon: DollarSign,
      color: "text-red-600",
      bgColor: "bg-red-50",
      href: "/finance"
    },
    {
      title: "活动参与商户数",
      value: formatNumber(mockStats.merchantsCount),
      change: `+${mockStats.merchantsChange}本周`,
      icon: Building,
      color: "text-red-600",
      bgColor: "bg-red-50",
      href: "/market"
    },
    {
      title: "优惠核销总额 (GMV)",
      value: formatCurrency(mockStats.gmvTotal),
      change: `+${formatCurrency(mockStats.gmvChange)}/昨日`,
      icon: ShoppingCart,
      color: "text-red-600",
      bgColor: "bg-red-50",
      href: "/strategy"
    },
    {
      title: "政策-活动转化率",
      value: `${mockStats.conversionRate}%`,
      change: `${mockStats.conversionChange > 0 ? '+' : ''}${mockStats.conversionChange}% 较上月`,
      icon: TrendingUp,
      color: "text-red-600",
      bgColor: "bg-red-50",
      href: "/policy"
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <div className={cn("p-2 rounded-lg", stat.bgColor)}>
                <Icon className={cn("h-4 w-4", stat.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <a href={stat.href} className="block">
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </a>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export function DashboardChart() {
  const [range, setRange] = React.useState<'7' | '30'>('30')
  const [showAmount, setShowAmount] = React.useState(true)
  const [showCount, setShowCount] = React.useState(true)
  const data = range === '7' ? mockChart7Days : mockChart30Days
  return (
    <Card>
      <CardHeader>
        <CardTitle>近期活动效果趋势图</CardTitle>
        <CardDescription>最近{range}天核销金额与核销笔数</CardDescription>
        <div className="flex items-center gap-2">
          <Button variant={range === '7' ? 'secondary' : 'outline'} size="sm" onClick={() => setRange('7')}>最近7天</Button>
          <Button variant={range === '30' ? 'secondary' : 'outline'} size="sm" onClick={() => setRange('30')}>最近30天</Button>
          <div className="ml-auto flex items-center gap-2">
            <Button variant={showAmount ? 'secondary' : 'outline'} size="sm" onClick={() => setShowAmount((v) => !v)}>核销金额</Button>
            <Button variant={showCount ? 'secondary' : 'outline'} size="sm" onClick={() => setShowCount((v) => !v)}>核销笔数</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <ReTooltip />
              <Legend />
              {showAmount && (
                <Bar yAxisId="left" dataKey="amount" name="核销金额" fill="#ef4444" />
              )}
              {showCount && (
                <Line yAxisId="right" type="monotone" dataKey="count" name="核销笔数" stroke="#0ea5e9" strokeWidth={2} dot={false} />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardQuickActions() {
  const actions = [
    { name: "发布政策", icon: FileText, href: "/policy" },
    { name: "商户审核", icon: Building, href: "/market" },
    { name: "数据导出", icon: TrendingUp, href: "/strategy" },
    { name: "预警设置", icon: AlertCircle, href: "/risk" }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>快捷操作</CardTitle>
        <CardDescription>
          常用功能快速入口
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant="outline"
                className="justify-start border-red-200 text-red-700 hover:bg-red-50"
                asChild
              >
                <a href={action.href}>
                  <Icon className="mr-2 h-4 w-4 text-red-600" />
                  {action.name}
                </a>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardRecentActivity() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'policy': return FileText
      case 'merchant': return Building
      case 'user': return Users
      case 'alert': return AlertCircle
      default: return BarChart
    }
  }

  const getBadgeColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-red-100 text-red-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      case 'info': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>最近活动</CardTitle>
        <CardDescription>
          系统最新动态和消息
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockActivities.map((activity) => {
            const Icon = getActivityIcon(activity.type)
            return (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className={cn("p-2 rounded-lg", getBadgeColor(activity.status))}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {activity.time}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {activity.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardMyTasks() {
  const [tab, setTab] = React.useState<'待我处理' | '我发起的' | '我已处理'>('待我处理')
  const tabCounts = {
    待我处理: mockTasks.filter((t) => t.category === '待我处理').length,
    我发起的: 8,
    我已处理: 2
  }
  const tasks = mockTasks.filter((t) => t.category === tab)
  return (
    <Card>
      <CardHeader>
        <CardTitle>我的待办中心</CardTitle>
        <CardDescription>清晰聚合需要你处理的工作</CardDescription>
        <div className="flex items-center gap-2">
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
            <TabsList>
              <TabsTrigger value="待我处理">待我处理 ({tabCounts.待我处理})</TabsTrigger>
              <TabsTrigger value="我发起的">我发起的 ({tabCounts.我发起的})</TabsTrigger>
              <TabsTrigger value="我已处理">我已处理 ({tabCounts.我已处理})</TabsTrigger>
            </TabsList>
            <TabsContent value="待我处理" />
            <TabsContent value="我发起的" />
            <TabsContent value="我已处理" />
          </Tabs>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm">查看全部</Button>
            <Button variant="outline" size="sm">刷新</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tasks.map((t) => (
            <div key={t.id} className="flex items-start justify-between rounded-lg border p-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{t.type}</Badge>
                  <span className="text-sm font-medium text-gray-900 truncate">{t.title}</span>
                </div>
                <div className="mt-1 text-xs text-gray-500">来自: {t.from} · {t.time}</div>
              </div>
              <Button asChild>
                <a href={t.actionHref}>去处理 →</a>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// 主要的Dashboard组件
export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-800">我的工作台</h1>
          <p className="text-gray-600">苏新消费数据监测与管理</p>
        </div>
        <div className="text-sm text-gray-600">
          {new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full' }).format(new Date())} · 王五 ▼
        </div>
      </div>

      <DashboardStatsCards />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DashboardChart />
        </div>
        <div className="space-y-6">
          <DashboardQuickActions />
          <DashboardRecentActivity />
        </div>
      </div>

      <DashboardMyTasks />
    </div>
  )
}

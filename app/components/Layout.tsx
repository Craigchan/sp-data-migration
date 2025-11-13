import { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Home, 
  FileText, 
  TrendingUp, 
  ShoppingCart, 
  Shield, 
  DollarSign, 
  BarChart3, 
  Settings,
  Bell,
  User,
  ChevronDown,
  ChevronRight,
  List,
  Users,
  Edit3,
  CheckCircle,
  Clock,
  BarChart,
  Settings2,
  ShieldCheck,
  CreditCard,
  Target,
  FileCheck,
  MessageSquare,
  GitBranch,
  Gift,
  Package,
  Award,
  ShoppingBag,
  Tag,
  Star,
  Play
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: Home, label: '工作台' },
  { 
    path: '/policy', 
    icon: FileText, 
    label: '政策设计中心',
    submenus: [
      { path: '/policy', label: '政策协同工作台', icon: Users },
      { path: '/policy/templates', label: '政策模板库', icon: FileText },
      { path: '/policy/evaluation', label: '政策效果评估', icon: BarChart3 }
    ]
  },
  { 
    path: '/benefit', 
    icon: Gift, 
    label: '权益中心',
    submenus: [
      { path: '/benefit', label: '权益创建', icon: Package },
      { path: '/benefit/templates', label: '权益模板库', icon: Award },
      { path: '/benefit/audit', label: '权益审核', icon: FileCheck },
      { path: '/benefit/published', label: '已发布权益', icon: ShoppingBag }
    ]
  },
  { 
    path: '/market', 
    icon: TrendingUp, 
    label: '市场运营',
    submenus: [
      { 
        path: '/market', 
        label: '市场分析', 
        icon: BarChart 
      },
      { 
        path: '/market/lifecycle', 
        label: '活动生命周期管理', 
        icon: Target,
        submenus: [
          { path: '/market/lifecycle/planning', label: '活动策划与审批', icon: FileText },
          { path: '/market/lifecycle/recruitment', label: '活动招募与准备', icon: Users },
          { path: '/market/lifecycle/execution', label: '活动执行与监控', icon: Play },
          { path: '/market/lifecycle/evaluation', label: '活动效果评估', icon: BarChart3 }
        ]
      },
      { 
        path: '/market/merchant', 
        label: '商户招募管理', 
        icon: ShoppingBag 
      },
      { 
        path: '/market/content', 
        label: '内容营销中心', 
        icon: Edit3 
      }
    ]
  },
  { 
    path: '/commerce', 
    icon: ShoppingCart, 
    label: '内容商务',
    submenus: [
      { path: '/commerce', label: '商务管理', icon: CreditCard },
      { path: '/commerce/content', label: '内容管理', icon: Edit3 }
    ]
  },
  { 
    path: '/risk', 
    icon: Shield, 
    label: '风险控制',
    submenus: [
      { path: '/risk', label: '风险评估', icon: ShieldCheck },
      { path: '/risk/monitoring', label: '风险监控', icon: Clock }
    ]
  },
  { 
    path: '/finance', 
    icon: DollarSign, 
    label: '财务结算',
    submenus: [
      { path: '/finance', label: '财务报表', icon: BarChart3 },
      { path: '/finance/settlement', label: '结算管理', icon: CheckCircle }
    ]
  },
  { 
    path: '/strategy', 
    icon: BarChart3, 
    label: '战略决策',
    submenus: [
      { path: '/strategy', label: '决策分析', icon: Target },
      { path: '/strategy/reports', label: '战略报告', icon: FileCheck }
    ]
  },
  { 
    path: '/system', 
    icon: Settings, 
    label: '系统管理',
    submenus: [
      { path: '/system', label: '系统设置', icon: Settings2 },
      { path: '/system/users', label: '用户管理', icon: Users }
    ]
  },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['/policy']);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSubmenu = (path: string) => {
    setExpandedMenus(prev => 
      prev.includes(path) 
        ? prev.filter(p => p !== path)
        : [...prev, path]
    );
  };

  const renderMenuItem = (item: any, level: number = 0) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;
    const hasSubmenu = item.submenus && item.submenus.length > 0;
    const isExpanded = expandedMenus.includes(item.path);
    
    let isSubmenuActive = false;
    if (hasSubmenu) {
      isSubmenuActive = item.submenus?.some((sub: any) => {
        if (sub.submenus) {
          return sub.submenus.some((subSub: any) => location.pathname === subSub.path);
        }
        return location.pathname === sub.path;
      });
    }

    return (
      <div key={item.path}>
        <div
          className={`flex items-center p-3 rounded-lg transition-colors min-w-0 cursor-pointer ${
            isActive || isSubmenuActive
              ? 'bg-red-100 text-red-700 border-r-2 border-red-600 font-semibold' 
              : 'text-gray-600 hover:bg-red-50 hover:text-red-700'
          } ${level > 0 ? 'ml-' + (level * 3) : ''}`}
          onClick={() => {
            if (hasSubmenu) {
              toggleSubmenu(item.path);
            } else {
              navigate(item.path);
            }
          }}
        >
          <Icon className="w-5 h-5 flex-shrink-0" />
          {sidebarOpen && (
            <>
              <span className="ml-3 truncate text-sm font-medium flex-1">
                {item.label}
              </span>
              {hasSubmenu && (
                isExpanded ? 
                  <ChevronDown className="w-4 h-4 flex-shrink-0" /> : 
                  <ChevronRight className="w-4 h-4 flex-shrink-0" />
              )}
            </>
          )}
        </div>
        
        {hasSubmenu && sidebarOpen && isExpanded && (
          <div className="ml-3 mt-2 space-y-1 border-l-2 border-red-100 pl-3">
            {item.submenus.map((submenu: any) => {
              if (submenu.submenus) {
                // 三级菜单
                return (
                  <div key={submenu.path}>
                    {renderMenuItem(submenu, level + 1)}
                  </div>
                );
              } else {
                // 二级菜单
                const isSubActive = location.pathname === submenu.path;
                const SubIcon = submenu.icon;
                return (
                  <Link
                    key={submenu.path}
                    to={submenu.path}
                    className={`flex items-center px-3 py-2 rounded-lg transition-colors text-sm ${
                      isSubActive
                        ? 'bg-red-50 text-red-700 border-l-2 border-red-600 font-medium ml-[-2px] pl-[10px]'
                        : 'text-gray-600 hover:bg-red-50 hover:text-red-700'
                    }`}
                  >
                    {SubIcon && <SubIcon className="w-4 h-4 flex-shrink-0 mr-3" />}
                    <span className="truncate">{submenu.label}</span>
                  </Link>
                );
              }
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-red-50 flex">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg transition-all duration-300 flex-shrink-0 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            {sidebarOpen && (
              <h1 className="text-xl font-bold text-red-700 truncate">苏新消费数据中枢</h1>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-red-50 flex-shrink-0"
            >
              {sidebarOpen ? <X className="w-5 h-5 text-red-600" /> : <Menu className="w-5 h-5 text-red-600" />}
            </button>
          </div>
          
          <nav className="space-y-2">
            {menuItems.map((item) => renderMenuItem(item))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col transition-all duration-300">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-red-200">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-800 truncate">
                {menuItems.find(item => item.path === location.pathname)?.label || '工作台'}
              </h2>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-red-50 relative">
                <Bell className="w-5 h-5 text-red-600" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full"></span>
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-700">管理员</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

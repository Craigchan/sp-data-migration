import * as React from "react"
import { cn } from "~/lib/utils"

interface GovernmentLayoutProps {
  children: React.ReactNode
  className?: string
}

export function GovernmentLayout({ children, className }: GovernmentLayoutProps) {
  return (
    <div className={cn("min-h-screen bg-gray-50", className)}>
      {children}
    </div>
  )
}

interface GovernmentHeaderProps {
  title: string
  userName?: string
  userRole?: string
  onLogout?: () => void
}

export function GovernmentHeader({ title, userName, userRole, onLogout }: GovernmentHeaderProps) {
  return (
    <header className="gov-red-header">
      <div className="gov-container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold">{title}</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {userName && (
              <div className="flex items-center space-x-2">
                <div className="text-sm">
                  <div className="font-medium">{userName}</div>
                  {userRole && <div className="text-red-100 text-xs">{userRole}</div>}
                </div>
              </div>
            )}
            {onLogout && (
              <button
                onClick={onLogout}
                className="text-red-100 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors border border-red-400 hover:border-red-300"
              >
                退出登录
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

interface GovernmentSidebarProps {
  items: Array<{
    name: string
    href: string
    icon?: React.ComponentType<{ className?: string }>
    current?: boolean
  }>
  className?: string
}

export function GovernmentSidebar({ items, className }: GovernmentSidebarProps) {
  return (
    <div className={cn("w-64 bg-white shadow-sm", className)}>
      <nav className="mt-5 px-2">
        <div className="space-y-1">
          {items.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                item.current ? "gov-nav-item-active" : "gov-nav-item",
                "group flex items-center px-2 py-2 text-base font-medium rounded-md"
              )}
            >
              {item.icon && (
                <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              )}
              {item.name}
            </a>
          ))}
        </div>
      </nav>
    </div>
  )
}

interface GovernmentContentProps {
  children: React.ReactNode
  title?: string
  breadcrumbs?: Array<{
    name: string
    href?: string
  }>
  actions?: React.ReactNode
  className?: string
}

export function GovernmentContent({ 
  children, 
  title, 
  breadcrumbs, 
  actions,
  className 
}: GovernmentContentProps) {
  return (
    <div className={cn("flex-1 overflow-auto", className)}>
      <div className="gov-container py-6">
        {breadcrumbs && (
          <nav className="flex mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <div>
                  <a href="/" className="text-gray-400 hover:text-gray-500">
                    <span className="sr-only">首页</span>
                    🏠
                  </a>
                </div>
              </li>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.name}>
                  <div className="flex items-center">
                    <span className="text-gray-400 mx-2">/</span>
                    {crumb.href ? (
                      <a
                        href={crumb.href}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        {crumb.name}
                      </a>
                    ) : (
                      <span className="text-gray-700 font-medium">
                        {crumb.name}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </nav>
        )}
        
        {(title || actions) && (
          <div className="flex items-center justify-between mb-6">
            {title && (
              <h1 className="text-2xl font-bold text-gray-900">
                {title}
              </h1>
            )}
            {actions && (
              <div className="flex items-center space-x-3">
                {actions}
              </div>
            )}
          </div>
        )}
        
        {children}
      </div>
    </div>
  )
}

interface GovernmentCardProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  actions?: React.ReactNode
  className?: string
}

export function GovernmentCard({ 
  children, 
  title, 
  subtitle, 
  actions,
  className 
}: GovernmentCardProps) {
  return (
    <div className={cn("gov-card", className)}>
      {(title || subtitle || actions) && (
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              {title && (
                <h3 className="text-lg font-medium text-gray-900">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-500 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
            {actions && (
              <div className="flex items-center space-x-2">
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
      <div className="px-6 py-4">
        {children}
      </div>
    </div>
  )
}

interface GovernmentStatusBadgeProps {
  status: 'success' | 'warning' | 'error' | 'info' | 'default'
  children: React.ReactNode
  className?: string
}

export function GovernmentStatusBadge({ status, children, className }: GovernmentStatusBadgeProps) {
  const statusClasses = {
    success: "gov-status-success",
    warning: "gov-status-warning", 
    error: "gov-status-error",
    info: "gov-status-info",
    default: "bg-gray-100 text-gray-800"
  }

  return (
    <span className={cn("gov-status-badge", statusClasses[status], className)}>
      {children}
    </span>
  )
}
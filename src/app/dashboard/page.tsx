"use client"

import {
  Bell,
  Home,
  BarChart3,
  Users,
  Settings,
  Search,
  Plus,
  DollarSign,
  ShoppingCart,
  Filter,
  Download,
  MoreHorizontal,
  Calendar,
  Globe,
  Zap,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Star,
  MessageSquare,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/UI/avatar"
import { Button } from "@/src/components/UI/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/UI/card"
import { Input } from "@/src/components/UI/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/src/components/UI/table"
import { Badge } from "@/src/components/UI/badge"
import { Progress } from "@/src/components/UI/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/UI/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/UI/dropdown-menu"

export default function ModernDashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
      description: "from last month",
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
    },
    {
      title: "Active Users",
      value: "2,350",
      change: "+180.1%",
      trend: "up",
      icon: Users,
      description: "from last month",
      color: "bg-gradient-to-r from-green-500 to-green-600",
    },
    {
      title: "Total Sales",
      value: "12,234",
      change: "+19%",
      trend: "up",
      icon: ShoppingCart,
      description: "from last month",
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
    },
    {
      title: "Conversion Rate",
      value: "3.2%",
      change: "+2.1%",
      trend: "up",
      icon: Target,
      description: "from last month",
      color: "bg-gradient-to-r from-orange-500 to-orange-600",
    },
  ]

  const activities = [
    {
      user: "Sarah Johnson",
      action: "completed a purchase",
      amount: "$299.00",
      time: "2 minutes ago",
      avatar: "/placeholder.svg?height=32&width=32",
      type: "purchase",
    },
    {
      user: "Mike Chen",
      action: "signed up for premium",
      amount: "$49.00",
      time: "5 minutes ago",
      avatar: "/placeholder.svg?height=32&width=32",
      type: "signup",
    },
    {
      user: "Emma Davis",
      action: "left a 5-star review",
      amount: "",
      time: "10 minutes ago",
      avatar: "/placeholder.svg?height=32&width=32",
      type: "review",
    },
    {
      user: "Alex Rodriguez",
      action: "upgraded subscription",
      amount: "$99.00",
      time: "15 minutes ago",
      avatar: "/placeholder.svg?height=32&width=32",
      type: "upgrade",
    },
  ]

  const projects = [
    {
      name: "Website Redesign",
      progress: 75,
      status: "In Progress",
      team: 4,
      deadline: "Dec 15",
      priority: "High",
    },
    {
      name: "Mobile App",
      progress: 45,
      status: "In Progress",
      team: 6,
      deadline: "Jan 20",
      priority: "Medium",
    },
    {
      name: "API Integration",
      progress: 90,
      status: "Review",
      team: 3,
      deadline: "Dec 5",
      priority: "High",
    },
    {
      name: "Marketing Campaign",
      progress: 30,
      status: "Planning",
      team: 5,
      deadline: "Feb 1",
      priority: "Low",
    },
  ]

  const transactions = [
    {
      id: "TXN-001",
      customer: "Olivia Martin",
      email: "olivia@example.com",
      status: "Completed",
      method: "Credit Card",
      amount: "$1,299.00",
      date: "2024-01-15",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    {
      id: "TXN-002",
      customer: "Jackson Lee",
      email: "jackson@example.com",
      status: "Pending",
      method: "PayPal",
      amount: "$599.00",
      date: "2024-01-14",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    {
      id: "TXN-003",
      customer: "Isabella Nguyen",
      email: "isabella@example.com",
      status: "Failed",
      method: "Bank Transfer",
      amount: "$899.00",
      date: "2024-01-13",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Enhanced Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 shadow-xl">
        <div className="flex h-16 items-center px-6 border-b border-slate-200/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Dashboard
              </span>
              <p className="text-xs text-slate-500">Analytics Hub</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Main</div>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-600/25"
          >
            <Home className="w-4 h-4" />
            <span>Overview</span>
            <Badge className="ml-auto bg-white/20 text-white border-0">12</Badge>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all duration-200"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all duration-200"
          >
            <Users className="w-4 h-4" />
            <span>Customers</span>
            <Badge className="ml-auto bg-green-100 text-green-700 border-0">+23</Badge>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all duration-200"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Orders</span>
          </a>

          <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mt-6">Tools</div>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all duration-200"
          >
            <Globe className="w-4 h-4" />
            <span>Website</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all duration-200"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </a>
        </nav>

        {/* Upgrade Card */}
        <div className="absolute bottom-4 left-4 right-4">
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 border-0 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">Upgrade to Pro</span>
              </div>
              <p className="text-xs text-white/80 mb-3">Unlock advanced features and get unlimited access.</p>
              <Button size="sm" className="w-full bg-white/20 hover:bg-white/30 border-0">
                Upgrade Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="pl-72">
        {/* Enhanced Header */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Good morning, Kang! 👋</h1>
              <p className="text-sm text-slate-500">What happening with your business today.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search anything..."
                className="pl-10 w-80 bg-slate-50/50 border-slate-200/60 focus:bg-white transition-colors"
              />
            </div>

            <Button variant="outline" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
            </Button>

            <Button variant="outline" size="icon">
              <Calendar className="w-4 h-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10 ring-2 ring-slate-200">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Avatar" />
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      MK
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Mason Kang</p>
                    <p className="text-xs leading-none text-muted-foreground">ngmcuong123456789@gmail.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Enhanced Dashboard Content */}
        <main className="p-8 space-y-8">
          {/* Enhanced Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="relative overflow-hidden border-0 shadow-lg shadow-slate-200/50 hover:shadow-xl transition-all duration-300"
              >
                <div className={`absolute inset-0 ${stat.color} opacity-5`}></div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${stat.color} shadow-lg`}>
                      <stat.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      {stat.trend === "up" ? (
                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                      )}
                      <span className={stat.trend === "up" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Enhanced Chart Area */}
            <Card className="lg:col-span-2 border-0 shadow-lg shadow-slate-200/50">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Revenue Analytics</CardTitle>
                    <CardDescription>Track your revenue performance over time</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="revenue" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="revenue">Revenue</TabsTrigger>
                    <TabsTrigger value="users">Users</TabsTrigger>
                    <TabsTrigger value="orders">Orders</TabsTrigger>
                  </TabsList>
                  <TabsContent value="revenue" className="space-y-4">
                    <div className="h-80 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200/60">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <BarChart3 className="w-8 h-8 text-white" />
                        </div>
                        <p className="text-slate-600 font-medium mb-2">Revenue Chart</p>
                        <p className="text-sm text-slate-500">Interactive revenue visualization</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Real-time Activity Feed */}
            <Card className="border-0 shadow-lg shadow-slate-200/50">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Live Activity</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-slate-500">Live</span>
                  </div>
                </div>
                <CardDescription>Real-time user activities and transactions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <Avatar className="h-8 w-8 ring-2 ring-slate-100">
                      <AvatarImage src={activity.avatar || "/placeholder.svg"} alt={activity.user} />
                      <AvatarFallback className="text-xs">
                        {activity.user
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium text-slate-900">{activity.user}</span>
                        <span className="text-slate-600"> {activity.action}</span>
                        {activity.amount && <span className="font-medium text-green-600"> {activity.amount}</span>}
                      </p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                    {activity.type === "review" && <Star className="w-4 h-4 text-yellow-500 mt-1" />}
                    {activity.type === "purchase" && <ShoppingCart className="w-4 h-4 text-green-500 mt-1" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Projects Overview */}
          <Card className="border-0 shadow-lg shadow-slate-200/50">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Active Projects</CardTitle>
                  <CardDescription>Monitor progress across all your projects</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl border border-slate-200/60 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-slate-900">{project.name}</h3>
                      <Badge
                        variant={
                          project.priority === "High"
                            ? "destructive"
                            : project.priority === "Medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {project.priority}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-slate-600">Progress</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span className="text-slate-600">{project.team} members</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span className="text-slate-600">{project.deadline}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Transactions Table */}
          <Card className="border-0 shadow-lg shadow-slate-200/50">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Recent Transactions</CardTitle>
                  <CardDescription>Latest customer transactions and payments</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-200/60">
                    <TableHead>Customer</TableHead>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id} className="border-slate-200/60 hover:bg-slate-50/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={transaction.avatar || "/placeholder.svg"} alt={transaction.customer} />
                            <AvatarFallback className="text-xs">
                              {transaction.customer
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-slate-900">{transaction.customer}</p>
                            <p className="text-xs text-slate-500">{transaction.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            transaction.status === "Completed"
                              ? "default"
                              : transaction.status === "Pending"
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {transaction.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600">{transaction.method}</TableCell>
                      <TableCell className="text-slate-600">{transaction.date}</TableCell>
                      <TableCell className="text-right font-medium">{transaction.amount}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="w-4 h-4 mr-2" />
                              Download Receipt
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Contact Customer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

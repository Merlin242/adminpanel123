import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Users, 
  Monitor, 
  TrendingUp, 
  Calendar,
  Clock,
  DollarSign,
  Activity,
  ChevronRight
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock data
  const stats = {
    totalRevenue: 152400,
    todayRevenue: 8500,
    activeUsers: 12,
    totalComputers: 8,
    occupancyRate: 75,
    todayBookings: 24
  };

  const recentBookings = [
    { id: 1, user: "Иван П.", computer: "PC #3", time: "14:00 - 17:00", status: "active" },
    { id: 2, user: "Мария К.", computer: "PC #1", time: "15:00 - 18:00", status: "active" },
    { id: 3, user: "Алексей С.", computer: "PC #7", time: "13:00 - 16:00", status: "completed" },
    { id: 4, user: "Дмитрий М.", computer: "PC #4", time: "16:00 - 20:00", status: "pending" },
    { id: 5, user: "Ольга В.", computer: "PC #2", time: "12:00 - 14:00", status: "completed" }
  ];

  const computerStatus = [
    { id: 1, name: "PC #1", status: "occupied", user: "Мария К.", timeLeft: "2ч 15м" },
    { id: 2, name: "PC #2", status: "occupied", user: "Антон Р.", timeLeft: "45м" },
    { id: 3, name: "PC #3", status: "occupied", user: "Иван П.", timeLeft: "1ч 30м" },
    { id: 4, name: "PC #4", status: "available", user: "-", timeLeft: "-" },
    { id: 5, name: "PC #5", status: "occupied", user: "Сергей Л.", timeLeft: "3ч 20м" },
    { id: 6, name: "PC #6", status: "available", user: "-", timeLeft: "-" },
    { id: 7, name: "PC #7", status: "available", user: "-", timeLeft: "-" },
    { id: 8, name: "PC #8", status: "maintenance", user: "-", timeLeft: "-" }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Активно</Badge>;
      case "completed":
        return <Badge variant="secondary">Завершено</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500">Ожидает</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getComputerStatusBadge = (status: string) => {
    switch (status) {
      case "occupied":
        return <Badge className="bg-red-500">Занят</Badge>;
      case "available":
        return <Badge className="bg-green-500">Свободен</Badge>;
      case "maintenance":
        return <Badge className="bg-yellow-500">Обслуживание</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Панель администратора</h1>
          <p className="text-muted-foreground">
            Управляйте компьютерным клубом в реальном времени
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-secondary">
            <TabsTrigger value="dashboard">Дашборд</TabsTrigger>
            <TabsTrigger value="bookings">Бронирования</TabsTrigger>
            <TabsTrigger value="computers">Компьютеры</TabsTrigger>
            <TabsTrigger value="analytics">Аналитика</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
                <CardHeader className="pb-3">
                  <CardDescription>Выручка за месяц</CardDescription>
                  <CardTitle className="text-3xl">{stats.totalRevenue.toLocaleString()}₽</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-green-500">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +12% к прошлому месяцу
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Выручка сегодня</CardDescription>
                  <CardTitle className="text-3xl">{stats.todayRevenue.toLocaleString()}₽</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {stats.todayBookings} бронирований
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Загруженность</CardDescription>
                  <CardTitle className="text-3xl">{stats.occupancyRate}%</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={stats.occupancyRate} className="h-2" />
                  <div className="flex items-center text-sm text-muted-foreground mt-2">
                    <Activity className="w-4 h-4 mr-1" />
                    {stats.activeUsers} из {stats.totalComputers} ПК
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Последние бронирования</span>
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentBookings.map((booking) => (
                      <div 
                        key={booking.id} 
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span>{booking.user}</span>
                            {getStatusBadge(booking.status)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {booking.computer} • {booking.time}
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Статус компьютеров</span>
                    <Monitor className="w-5 h-5 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {computerStatus.map((pc) => (
                      <div 
                        key={pc.id} 
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                      >
                        <div className="flex items-center gap-3">
                          <Monitor className="w-4 h-4 text-muted-foreground" />
                          <span>{pc.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {pc.status === "occupied" && (
                            <span className="text-sm text-muted-foreground hidden sm:inline">
                              {pc.timeLeft}
                            </span>
                          )}
                          {getComputerStatusBadge(pc.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Все бронирования</CardTitle>
                <CardDescription>Управление бронированиями клиентов</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentBookings.map((booking) => (
                    <div 
                      key={booking.id} 
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors gap-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-primary" />
                          <span>{booking.user}</span>
                          {getStatusBadge(booking.status)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.computer} • {booking.time}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Изменить</Button>
                        <Button variant="destructive" size="sm">Отменить</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Computers Tab */}
          <TabsContent value="computers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Управление компьютерами</CardTitle>
                <CardDescription>Мониторинг и управление состоянием ПК</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {computerStatus.map((pc) => (
                    <Card key={pc.id} className="border-border">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{pc.name}</CardTitle>
                          {getComputerStatusBadge(pc.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {pc.status === "occupied" && (
                          <>
                            <div className="text-sm">
                              <span className="text-muted-foreground">Пользователь:</span>
                              <div>{pc.user}</div>
                            </div>
                            <div className="text-sm">
                              <span className="text-muted-foreground">Осталось:</span>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {pc.timeLeft}
                              </div>
                            </div>
                          </>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                        >
                          {pc.status === "maintenance" ? "Снять с обслуживания" : "Управление"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Средний чек</CardDescription>
                  <CardTitle className="text-2xl">450₽</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-green-500">+8% к прошлой неделе</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Среднее время сессии</CardDescription>
                  <CardTitle className="text-2xl">3.2ч</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">Стабильно</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Новых клиентов</CardDescription>
                  <CardTitle className="text-2xl">47</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-green-500">+15% к прошлому месяцу</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Повторных визитов</CardDescription>
                  <CardTitle className="text-2xl">68%</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-green-500">+5% к прошлому месяцу</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Популярные времена</CardTitle>
                <CardDescription>Загруженность по часам</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { time: "10:00 - 14:00", load: 45 },
                    { time: "14:00 - 18:00", load: 85 },
                    { time: "18:00 - 22:00", load: 95 },
                    { time: "22:00 - 02:00", load: 70 },
                    { time: "02:00 - 06:00", load: 30 }
                  ].map((slot, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2 text-sm">
                        <span>{slot.time}</span>
                        <span className="text-muted-foreground">{slot.load}%</span>
                      </div>
                      <Progress value={slot.load} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

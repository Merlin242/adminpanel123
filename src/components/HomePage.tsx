import { Gamepad2, Monitor, Clock, Wifi, Zap, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Monitor,
      title: "Мощные ПК",
      description: "RTX 4090, Intel i9, 32GB RAM"
    },
    {
      icon: Wifi,
      title: "Быстрый интернет",
      description: "1 Гбит/с без задержек"
    },
    {
      icon: Clock,
      title: "24/7",
      description: "Работаем круглосуточно"
    },
    {
      icon: Zap,
      title: "Комфорт",
      description: "Кондиционеры, напитки, снеки"
    }
  ];

  const popularGames = [
    "CS2", "Dota 2", "Valorant", "GTA V", "Cyberpunk 2077", "Fortnite"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              Лучший компьютерный клуб в городе
            </Badge>
            <h1 className="mb-6">
              Играй на максимальных настройках
            </h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Современные игровые компьютеры, комфортные условия и дружелюбная атмосфера. 
              Присоединяйся к нашему киберспортивному сообществу!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => onNavigate('tariffs')}>
                Выбрать тариф
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate('computers')}>
                Наши компьютеры
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-12">Почему выбирают нас</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Games */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Популярные игры</h2>
            <p className="text-muted-foreground">
              Все последние хиты уже установлены и готовы к игре
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {popularGames.map((game, index) => (
              <Badge key={index} variant="secondary" className="text-base py-2 px-4">
                <Gamepad2 className="w-4 h-4 mr-2" />
                {game}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 to-accent/20">
        <div className="max-w-4xl mx-auto text-center">
          <Users className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h2 className="mb-4">Готов начать играть?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Забронируй место прямо сейчас и получи бонусный час на первое посещение!
          </p>
          <Button size="lg" onClick={() => onNavigate('tariffs')}>
            Посмотреть тарифы
          </Button>
        </div>
      </section>
    </div>
  );
}

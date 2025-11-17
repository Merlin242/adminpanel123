import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { Badge } from "./ui/badge";

export function TariffsPage() {
  const tariffs = [
    {
      name: "Базовый",
      price: "100",
      period: "час",
      description: "Идеально для начинающих",
      features: [
        "Стандартный ПК",
        "Интернет 500 Мбит/с",
        "Базовые игры",
        "Напитки (доп. оплата)"
      ],
      popular: false
    },
    {
      name: "Премиум",
      price: "200",
      period: "час",
      description: "Для настоящих геймеров",
      features: [
        "Топовый ПК (RTX 4090)",
        "Интернет 1 Гбит/с",
        "Все игры",
        "Бесплатные напитки",
        "Приоритетное бронирование"
      ],
      popular: true
    },
    {
      name: "VIP",
      price: "300",
      period: "час",
      description: "Максимальный комфорт",
      features: [
        "VIP зона с отдельным ПК",
        "Интернет 1 Гбит/с",
        "Все игры + ранний доступ",
        "Неограниченные напитки и снеки",
        "Персональный менеджер",
        "Стриминг оборудование"
      ],
      popular: false
    }
  ];

  const subscriptions = [
    {
      name: "Месячный абонемент",
      hours: "50 часов",
      price: "4500",
      savings: "Экономия 500₽"
    },
    {
      name: "Безлимит на месяц",
      hours: "∞ часов",
      price: "8000",
      savings: "Лучшее предложение"
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="mb-4">Тарифы и цены</h1>
          <p className="text-muted-foreground text-lg">
            Выбери подходящий тариф и начни играть уже сегодня
          </p>
        </div>

        {/* Hourly Tariffs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {tariffs.map((tariff, index) => (
            <Card 
              key={index} 
              className={`relative ${
                tariff.popular 
                  ? 'border-primary shadow-lg shadow-primary/20' 
                  : 'border-border'
              }`}
            >
              {tariff.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                  Популярный
                </Badge>
              )}
              <CardHeader>
                <CardTitle>{tariff.name}</CardTitle>
                <CardDescription>{tariff.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">{tariff.price}₽</span>
                  <span className="text-muted-foreground ml-2">/ {tariff.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tariff.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={tariff.popular ? "default" : "outline"}
                >
                  Выбрать тариф
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Subscriptions */}
        <div>
          <h2 className="text-center mb-8">Абонементы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {subscriptions.map((sub, index) => (
              <Card key={index} className="border-accent/50 bg-accent/5">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{sub.name}</CardTitle>
                      <CardDescription className="mt-2">{sub.hours}</CardDescription>
                    </div>
                    <Badge variant="secondary">{sub.savings}</Badge>
                  </div>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-accent">{sub.price}₽</span>
                  </div>
                </CardHeader>
                <CardFooter>
                  <Button className="w-full" variant="outline">
                    Купить абонемент
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

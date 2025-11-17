import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Monitor, Cpu, HardDrive, Zap, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "./ui/button";

export function ComputersPage() {
  const computers = [
    {
      id: 1,
      name: "Gaming PC #1",
      tier: "VIP",
      status: "available",
      specs: {
        cpu: "Intel Core i9-14900K",
        gpu: "NVIDIA RTX 4090 24GB",
        ram: "64GB DDR5",
        storage: "2TB NVMe SSD",
        monitor: "27\" 240Hz QHD"
      }
    },
    {
      id: 2,
      name: "Gaming PC #2",
      tier: "VIP",
      status: "occupied",
      specs: {
        cpu: "Intel Core i9-14900K",
        gpu: "NVIDIA RTX 4090 24GB",
        ram: "64GB DDR5",
        storage: "2TB NVMe SSD",
        monitor: "27\" 240Hz QHD"
      }
    },
    {
      id: 3,
      name: "Gaming PC #3",
      tier: "Премиум",
      status: "available",
      specs: {
        cpu: "Intel Core i7-14700K",
        gpu: "NVIDIA RTX 4080 16GB",
        ram: "32GB DDR5",
        storage: "1TB NVMe SSD",
        monitor: "27\" 165Hz QHD"
      }
    },
    {
      id: 4,
      name: "Gaming PC #4",
      tier: "Премиум",
      status: "available",
      specs: {
        cpu: "Intel Core i7-14700K",
        gpu: "NVIDIA RTX 4080 16GB",
        ram: "32GB DDR5",
        storage: "1TB NVMe SSD",
        monitor: "27\" 165Hz QHD"
      }
    },
    {
      id: 5,
      name: "Gaming PC #5",
      tier: "Премиум",
      status: "occupied",
      specs: {
        cpu: "Intel Core i7-14700K",
        gpu: "NVIDIA RTX 4080 16GB",
        ram: "32GB DDR5",
        storage: "1TB NVMe SSD",
        monitor: "27\" 165Hz QHD"
      }
    },
    {
      id: 6,
      name: "Gaming PC #6",
      tier: "Базовый",
      status: "available",
      specs: {
        cpu: "Intel Core i5-13600K",
        gpu: "NVIDIA RTX 4060 Ti 8GB",
        ram: "16GB DDR5",
        storage: "512GB NVMe SSD",
        monitor: "24\" 144Hz Full HD"
      }
    },
    {
      id: 7,
      name: "Gaming PC #7",
      tier: "Базовый",
      status: "available",
      specs: {
        cpu: "Intel Core i5-13600K",
        gpu: "NVIDIA RTX 4060 Ti 8GB",
        ram: "16GB DDR5",
        storage: "512GB NVMe SSD",
        monitor: "24\" 144Hz Full HD"
      }
    },
    {
      id: 8,
      name: "Gaming PC #8",
      tier: "Базовый",
      status: "available",
      specs: {
        cpu: "Intel Core i5-13600K",
        gpu: "NVIDIA RTX 4060 Ti 8GB",
        ram: "16GB DDR5",
        storage: "512GB NVMe SSD",
        monitor: "24\" 144Hz Full HD"
      }
    }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "VIP":
        return "bg-accent text-accent-foreground";
      case "Премиум":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="mb-4">Наши компьютеры</h1>
          <p className="text-muted-foreground text-lg">
            Все ПК оснащены последним железом и готовы к любым играм
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-card/50">
            <CardContent className="pt-6 text-center">
              <Monitor className="w-8 h-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{computers.length}</div>
              <div className="text-sm text-muted-foreground">Всего ПК</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50">
            <CardContent className="pt-6 text-center">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <div className="text-2xl font-bold">
                {computers.filter(c => c.status === 'available').length}
              </div>
              <div className="text-sm text-muted-foreground">Свободно</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50">
            <CardContent className="pt-6 text-center">
              <XCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <div className="text-2xl font-bold">
                {computers.filter(c => c.status === 'occupied').length}
              </div>
              <div className="text-sm text-muted-foreground">Занято</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50">
            <CardContent className="pt-6 text-center">
              <Zap className="w-8 h-8 mx-auto mb-2 text-accent" />
              <div className="text-2xl font-bold">2</div>
              <div className="text-sm text-muted-foreground">VIP зоны</div>
            </CardContent>
          </Card>
        </div>

        {/* Computers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {computers.map((computer) => (
            <Card 
              key={computer.id} 
              className={`relative ${
                computer.status === 'available' 
                  ? 'border-green-500/30 hover:border-green-500/50' 
                  : 'border-red-500/30 opacity-75'
              } transition-all`}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg">{computer.name}</CardTitle>
                  <Badge className={getTierColor(computer.tier)} variant="secondary">
                    {computer.tier}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  {computer.status === 'available' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-500">Свободен</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-500">Занят</span>
                    </>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <Cpu className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{computer.specs.cpu}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Zap className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{computer.specs.gpu}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <HardDrive className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">
                    {computer.specs.ram} • {computer.specs.storage}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Monitor className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{computer.specs.monitor}</span>
                </div>
                <Button 
                  className="w-full mt-4" 
                  variant={computer.status === 'available' ? 'default' : 'secondary'}
                  disabled={computer.status === 'occupied'}
                >
                  {computer.status === 'available' ? 'Забронировать' : 'Недоступен'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

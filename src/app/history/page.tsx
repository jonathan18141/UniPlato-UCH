
"use client";

import { Navbar } from "@/components/navbar";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";

export default function HistoryPage() {
  const { user } = useAuth();

  const MOCK_HISTORY = [
    { date: "15 Mayo, 2024", meal: "Lomo Saltado + Chicha", status: "entregado", cost: "S/ 7.50" },
    { date: "14 Mayo, 2024", meal: "Ají de Gallina + Gelatina", status: "entregado", cost: "S/ 7.50" },
    { date: "13 Mayo, 2024", meal: "Ceviche + Chicha", status: "entregado", cost: "S/ 7.50" },
    { date: "10 Mayo, 2024", meal: "Causa Rellena + Infusión", status: "entregado", cost: "S/ 7.50" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-primary">Mi Historial de Consumo</h1>
          <p className="text-muted-foreground">Registro de tus reservas pasadas en el comedor UCH.</p>
        </header>

        <div className="max-w-3xl mx-auto space-y-4">
          {MOCK_HISTORY.map((item, idx) => (
            <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full hidden sm:block">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.meal}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Clock className="h-3 w-3" />
                      <span>{item.date}</span>
                      <span className="mx-1">•</span>
                      <MapPin className="h-3 w-3" />
                      <span>Comedor Central</span>
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <p className="font-bold text-primary">{item.cost}</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100 border-none">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    {item.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {MOCK_HISTORY.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border">
              <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">No tienes reservas registradas todavía.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

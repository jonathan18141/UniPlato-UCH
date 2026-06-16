
"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuItem } from "@/lib/types";
import { ShoppingCart, BrainCircuit, Info, CheckCircle2, QrCode, Upload } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
//import { studentNutritionalAssistant } from "@/ai/flows/student-nutritional-assistant";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const MOCK_MENU: MenuItem[] = [
  { id: "1", name: "Lomo Saltado", category: "principal", description: "Carne de res salteada con cebolla y tomate.", available: true, stock: 45 },
  { id: "2", name: "Ají de Gallina", category: "principal", description: "Crema de ají con pechuga de pollo deshilachada.", available: true, stock: 30 },
  { id: "3", name: "Ceviche de Pescado", category: "principal", description: "Pescado fresco marinado en limón.", available: true, stock: 15 },
  { id: "4", name: "Causa Rellena", category: "entrada", description: "Papa amarilla prensada rellena de pollo.", available: true, stock: 50 },
  { id: "5", name: "Ensalada Rusa", category: "entrada", description: "Beterraga, zanahoria y arvejas con mayonesa.", available: true, stock: 40 },
  { id: "6", name: "Gelatina de Fresa", category: "postre", description: "Clásico postre refrescante.", available: true, stock: 60 },
  { id: "7", name: "Chicha Morada", category: "bebida", description: "Bebida de maíz morado con piña.", available: true, stock: 100 },
];

export default function MenuPage() {
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentFile, setPaymentFile] = useState<string | null>(null);
  const { toast } = useToast();

  const addToCart = (item: MenuItem) => {
    if (cart.find(i => i.category === item.category)) {
      toast({
        title: "Categoría ocupada",
        description: `Ya seleccionaste un(a) ${item.category}. Solo puedes elegir uno por reserva.`,
        variant: "destructive"
      });
      return;
    }
    setCart([...cart, item]);
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(i => i.id !== id));
    setAnalysis(null);
  };

  const analyzeNutrition = async () => {
    if (cart.length === 0) return;
    setIsAnalyzing(true);
    setAnalysis(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const selectedNames = cart.map(c => c.name).join(", ");
      
      const mockResult = {
        text: `### 🥗 Análisis Nutricional de tu Selección (${selectedNames})\n\n` +
              `* **Calorías Estimadas:** 650 kcal (Apropiado para un almuerzo universitario).\n` +
              `* **Macronutrientes:** Buen balance de carbohidratos complejos y proteínas. Excelente opción para mantener la energía durante tus clases de la tarde.\n\n` +
              `_Nota: El asistente se encuentra ejecutándose en modo de demostración para el prototipo estático._`
      };

      
      setAnalysis(mockResult as any);

    } catch (err: any) {
      toast({ 
        title: "Error de IA", 
        description: "No se pudo realizar el análisis nutricional. Intente nuevamente.", 
        variant: "destructive" 
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReservation = () => {
    if (!paymentFile) {
      toast({ title: "Falta Pago", description: "Por favor carga tu comprobante de Yape/Plin.", variant: "destructive" });
      return;
    }
    toast({ title: "Reserva Exitosa", description: "Tu reserva ha sido enviada para validación." });
    setShowCheckout(false);
    setCart([]);
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Menú del Día</h1>
            <p className="text-muted-foreground">Selecciona tus platos para el almuerzo de hoy.</p>
          </div>
          <Button variant="outline" className="relative h-12 px-6" onClick={() => setShowCheckout(true)} disabled={cart.length === 0}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Mi Selección
            {cart.length > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground">{cart.length}</Badge>
            )}
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="principal" className="w-full">
              <TabsList className="grid grid-cols-4 w-full h-12">
                <TabsTrigger value="entrada">Entradas</TabsTrigger>
                <TabsTrigger value="principal">Segundos</TabsTrigger>
                <TabsTrigger value="postre">Postres</TabsTrigger>
                <TabsTrigger value="bebida">Bebidas</TabsTrigger>
              </TabsList>
              
              {["entrada", "principal", "postre", "bebida"].map((cat) => (
                <TabsContent key={cat} value={cat} className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {MOCK_MENU.filter(item => item.category === cat).map(item => {
                      const placeholder = PlaceHolderImages.find(img => img.id === `menu-item-${item.id}`);
                      const imageUrl = placeholder?.imageUrl || `https://picsum.photos/seed/${encodeURIComponent(item.name)}/600/400`;
                      const imageHint = placeholder?.imageHint || item.name;

                      return (
                        <Card key={item.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow bg-white">
                          <div className="relative h-48 w-full">
                            <Image 
                              src={imageUrl} 
                              alt={item.name} 
                              fill 
                              className="object-cover"
                              data-ai-hint={imageHint}
                            />
                            {item.stock < 20 && (
                              <Badge variant="destructive" className="absolute top-2 right-2">¡Quedan pocos!</Badge>
                            )}
                          </div>
                          <CardHeader className="pb-2">
                            <CardTitle className="flex justify-between items-center text-lg">
                              {item.name}
                              <span className="text-sm font-normal text-muted-foreground">S/ 7.50</span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pb-2">
                            <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                            <p className="text-xs mt-2 font-medium text-primary">Stock: {item.stock} raciones</p>
                          </CardContent>
                          <CardFooter>
                            <Button 
                              className="w-full" 
                              onClick={() => addToCart(item)}
                              disabled={cart.some(c => c.id === item.id)}
                              variant={cart.some(c => c.id === item.id) ? "outline" : "default"}
                            >
                              {cart.some(c => c.id === item.id) ? "Seleccionado" : "Agregar"}
                            </Button>
                          </CardFooter>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          <aside className="space-y-6">
            <Card className="border-accent/30 bg-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <BrainCircuit className="h-5 w-5 text-accent-foreground" />
                  Asistente Nutricional IA
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">
                    Agrega platos a tu selección para obtener un análisis nutricional.
                  </p>
                ) : (
                  <>
                    <Button 
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" 
                      onClick={analyzeNutrition} 
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? "Analizando..." : "Analizar mi Almuerzo"}
                    </Button>
                    
                    {analysis && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <div className={`p-3 rounded-lg border flex items-start gap-3 ${analysis.isBalanced ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                          {analysis.isBalanced ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                          ) : (
                            <Info className="h-5 w-5 text-yellow-600 shrink-0" />
                          )}
                          <div>
                            <p className="text-sm font-bold">{analysis.isBalanced ? "Balanceado" : "Puede mejorar"}</p>
                            <p className="text-xs text-muted-foreground">{analysis.balanceAnalysis}</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Sugerencias:</p>
                          <ul className="text-xs space-y-1 list-disc pl-4 text-muted-foreground">
                            {analysis.suggestions.map((s: string, i: number) => <li key={i}>{s}</li>)}
                          </ul>
                        </div>
                        
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Tip Saludable:</p>
                          <p className="text-xs text-muted-foreground bg-white p-2 rounded border">{analysis.healthTips[0]}</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>

      {/* Checkout Dialog */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline text-primary">Confirmar Reserva</DialogTitle>
            <DialogDescription>
              Resumen de tu selección y proceso de pago.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 my-4">
            <div className="space-y-2">
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Resumen:</p>
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center p-2 bg-muted/30 rounded-lg">
                  <span className="text-sm font-medium">{item.name}</span>
                  <Badge variant="outline" className="capitalize">{item.category}</Badge>
                </div>
              ))}
              <div className="pt-2 border-t flex justify-between items-center font-bold text-lg">
                <span>Total</span>
                <span>S/ {(cart.length * 7.5).toFixed(2)}</span>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-xl border border-primary/20 flex flex-col items-center">
              <p className="text-sm font-medium mb-3">Escanea para pagar con Yape o Plin</p>
              <div className="bg-white p-2 rounded-lg shadow-inner mb-4">
                <QrCode className="h-32 w-32 text-primary" />
              </div>
              <div className="w-full space-y-4">
                <Label htmlFor="screenshot" className="text-center block">Cargar Comprobante</Label>
                <div className="relative">
                  <Input 
                    id="screenshot" 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => setPaymentFile(e.target.value)}
                  />
                  <Button 
                    variant="outline" 
                    className="w-full border-dashed border-2 h-20"
                    onClick={() => document.getElementById('screenshot')?.click()}
                  >
                    {paymentFile ? (
                      <span className="text-green-600 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5" /> Comprobante Cargado
                      </span>
                    ) : (
                      <span className="flex flex-col items-center gap-1 text-muted-foreground">
                        <Upload className="h-6 w-6" /> Click para subir captura
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowCheckout(false)}>Cancelar</Button>
            <Button onClick={handleReservation} disabled={!paymentFile} className="bg-primary hover:bg-primary/90">Confirmar y Reservar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

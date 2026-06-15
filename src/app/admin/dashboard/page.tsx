
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  BarChart, 
  Users, 
  Utensils, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Package, 
  RefreshCw,
  Search,
  Filter
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ReservationRecord {
  id: string;
  student: string;
  items: string;
  amount: number;
  status: 'pendiente' | 'validado' | 'entregado';
  time: string;
}

const MOCK_RESERVATIONS: ReservationRecord[] = [
  { id: "RES-001", student: "Jon Ortiz Ho", items: "Lomo Saltado, Chicha", amount: 15.00, status: 'pendiente', time: "10:30 AM" },
  { id: "RES-002", student: "Maria Salas", items: "Ají de Gallina, Gelatina", amount: 15.00, status: 'validado', time: "10:35 AM" },
  { id: "RES-003", student: "Carlos Vega", items: "Ceviche, Chicha", amount: 15.00, status: 'entregado', time: "11:00 AM" },
  { id: "RES-004", student: "Ana Luna", items: "Lomo Saltado, Gelatina", amount: 15.00, status: 'pendiente', time: "11:15 AM" },
];

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [reservations, setReservations] = useState(MOCK_RESERVATIONS);
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return null;

  const validatePayment = (id: string) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: 'validado' } : r));
    toast({ title: "Pago Validado", description: `La reserva ${id} ha sido confirmada.` });
  };

  const deliverMeal = (id: string) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: 'entregado' } : r));
    toast({ title: "Comida Entregada", description: `Se registró la entrega de la reserva ${id}.` });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Panel de Administración</h1>
            <p className="text-muted-foreground">Monitor en tiempo real del comedor UCH.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><RefreshCw className="mr-2 h-4 w-4" /> Actualizar</Button>
            <Button className="bg-primary hover:bg-primary/90">Generar Reporte</Button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Reservas</p>
                  <p className="text-3xl font-bold text-primary">124</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-full">
                  <BarChart className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Estudiantes Hoy</p>
                  <p className="text-3xl font-bold text-primary">86</p>
                </div>
                <div className="p-3 bg-accent/20 rounded-full">
                  <Users className="h-6 w-6 text-accent-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Raciones Disponibles</p>
                  <p className="text-3xl font-bold text-primary">45</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Package className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Recaudado (Y/P)</p>
                  <p className="text-3xl font-bold text-primary">S/ 930</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Reservations Table */}
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline">Reservas Recientes</CardTitle>
                <CardDescription>Validación de pagos y entregas.</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Buscar estudiante..." className="pl-9 w-48" />
                </div>
                <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Estudiante</TableHead>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reservations.map((res) => (
                    <TableRow key={res.id}>
                      <TableCell>
                        <div className="font-medium">{res.student}</div>
                        <div className="text-xs text-muted-foreground">{res.time}</div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {res.items}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={res.status === 'validado' ? 'default' : res.status === 'entregado' ? 'secondary' : 'destructive'}
                          className="capitalize"
                        >
                          {res.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" title="Ver Comprobante">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {res.status === 'pendiente' && (
                            <Button size="sm" variant="outline" onClick={() => validatePayment(res.id)} className="text-green-600 border-green-200 bg-green-50 hover:bg-green-100">
                              Validar
                            </Button>
                          )}
                          {res.status === 'validado' && (
                            <Button size="sm" onClick={() => deliverMeal(res.id)} className="bg-primary">
                              Entregar
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Real-time Menu Status */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-headline">Stock de Platos</CardTitle>
              <CardDescription>Actualización de disponibilidad.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg bg-white">
                <div className="flex items-center gap-3">
                  <Utensils className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-bold">Lomo Saltado</p>
                    <p className="text-xs text-muted-foreground">12 raciones restantes</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="text-destructive border-destructive/20 hover:bg-destructive/10">Agotar</Button>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-white">
                <div className="flex items-center gap-3">
                  <Utensils className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-bold">Ají de Gallina</p>
                    <p className="text-xs text-muted-foreground">3 raciones restantes</p>
                  </div>
                </div>
                <Badge variant="destructive">Crítico</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/50 grayscale opacity-60">
                <div className="flex items-center gap-3">
                  <Utensils className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-bold">Ceviche</p>
                    <p className="text-xs">Agotado</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost">Habilitar</Button>
              </div>
              <Button variant="link" className="w-full text-primary mt-4">Ver gestión de inventario completa</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

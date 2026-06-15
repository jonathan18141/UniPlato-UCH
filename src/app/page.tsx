
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Utensils, Calendar, Smartphone, BrainCircuit } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <Utensils className="h-12 w-12 text-primary mb-4" />
          <span className="text-lg text-primary font-medium">Cargando UniPlato...</span>
        </div>
      </div>
    );
  }

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-cafeteria');

  // Extraemos el nombre de usuario del correo institucional (ej: jonortizho@uch.edu.pe -> jonortizho)
  const username = user.email.split('@')[0];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative w-full h-[400px] bg-primary overflow-hidden">
          <Image
            src={heroImage?.imageUrl || "https://picsum.photos/seed/uch/1200/600"}
            alt="UCH Cafeteria"
            fill
            className="object-cover opacity-40"
            data-ai-hint="modern cafeteria"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6 space-y-6">
            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
              Bienvenido, {username}
            </h1>
            <p className="text-xl md:text-2xl font-body max-w-2xl drop-shadow-md">
              Reserva tu comida hoy de manera rápida y segura con pagos vía Yape/Plin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-14 px-8" asChild>
                <Link href="/menu">Reservar Ahora</Link>
              </Button>
              {user.role === 'admin' && (
                <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20 h-14 px-8" asChild>
                  <Link href="/admin/dashboard">Gestionar Comedor</Link>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="py-16 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-4 rounded-xl w-fit mb-6">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Menú Actualizado</h3>
              <p className="text-muted-foreground">Consulta los platos disponibles diariamente y selecciona tus favoritos con un clic.</p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="bg-accent/20 p-4 rounded-xl w-fit mb-6">
                <Smartphone className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Pagos Rápidos</h3>
              <p className="text-muted-foreground">Valida tu reserva cargando tu captura de Yape o Plin. Proceso 100% digital.</p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-4 rounded-xl w-fit mb-6">
                <BrainCircuit className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Asistente IA</h3>
              <p className="text-muted-foreground">Obtén consejos nutricionales personalizados basados en tu selección de platos.</p>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 UniPlato UCH - Sistema de Gestión de Comedor Universitario</p>
          <p className="text-sm mt-2">Universidad de Ciencias y Humanidades - Lima, Perú</p>
        </div>
      </footer>
    </div>
  );
}


"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Utensils, LogOut, User, Menu as MenuIcon, LayoutDashboard, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Utensils className="h-6 w-6 text-primary" />
          <span className="font-headline font-bold text-xl tracking-tight text-primary">UniPlato UCH</span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex gap-4 mr-4">
            <Button variant="ghost" asChild>
              <Link href="/menu">
                <MenuIcon className="mr-2 h-4 w-4" />
                Menú
              </Link>
            </Button>
            {user.role === 'admin' ? (
              <Button variant="ghost" asChild>
                <Link href="/admin/dashboard">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Panel Admin
                </Link>
              </Button>
            ) : (
              <Button variant="ghost" asChild>
                <Link href="/history">
                  <History className="mr-2 h-4 w-4" />
                  Mi Historial
                </Link>
              </Button>
            )}
          </div>

          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Salir
          </Button>
        </div>
      </div>
    </nav>
  );
}

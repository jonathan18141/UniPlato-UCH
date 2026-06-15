
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Utensils, Lock, Mail, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from "@/hooks/use-auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.endsWith("@uch.edu.pe")) {
      setError("Solo se permiten correos institucionales @uch.edu.pe");
      return;
    }

    // Mock verification for requested credentials
    const validCredentials = [
      { e: 'jonortizho@uch.edu.pe', p: '123456789' },
      { e: 'admin@uch.edu.pe', p: '123456789' }
    ];

    const isValid = validCredentials.some(cred => cred.e === email && cred.p === password);

    if (isValid) {
      login(email);
    } else {
      setError("Credenciales inválidas. Verifique su correo y contraseña.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <div className="p-3 bg-primary/10 rounded-full mb-2">
            <Utensils className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline font-bold text-primary">UniPlato UCH</CardTitle>
          <CardDescription className="text-center">
            Acceso exclusivo para la comunidad universitaria
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="nombre@uch.edu.pe"
                  type="email"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Contraseña"
                  type="password"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full h-11 text-lg font-medium bg-primary hover:bg-primary/90">
              Iniciar Sesión
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col text-sm text-center text-muted-foreground">
          <p>¿Problemas con tu cuenta?</p>
          <p className="text-primary hover:underline cursor-pointer">Soporte Técnico UCH</p>
        </CardFooter>
      </Card>
    </div>
  );
}

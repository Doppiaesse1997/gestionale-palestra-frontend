"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {ShieldCheck} from "lucide-react";
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import apiClient from "@/lib/apiClient";
import Cookies from "js-cookie";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error,setError] = useState("");
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const checkAuth = async () => {
            try {
                await apiClient.get("/auth/verify");
                router.replace("/");
            }catch (e){
                setLoading(false);
            }
        }
        checkAuth();
    },[router]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        try {
            await apiClient.post("/auth/login", {
                username,
                password,
            })
                router.push("/");
        }catch (e) {
            if(axios.isAxiosError(e) && e.response) {
                setError(e.response.data.error || "Credenziali non valide. Riprova");
            }else {
                setError("Si è verificato un errore del server")
            }
        }
    }

  return (
    <form className={cn("flex flex-col gap-6", className)} {...props} onSubmit={handleSubmit} >
      <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex gap-2 items-center">
              <h1 className="text-2xl font-bold">Login </h1>
              <ShieldCheck className="" />
          </div>
        <p className="text-muted-foreground text-sm text-balance">
            Inserisci il tuo <strong>username</strong> per effettuare l'accesso
        </p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-3">
          <Label htmlFor="username">Username</Label>
          <Input
              id="username"
              placeholder="Inserisci il tuo username"
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
          />
        </div>
        <div className="grid gap-3">
          <div className="flex items-center">
            <Label htmlFor="password">Password</Label>
          </div>
          <Input
              id="password"
              placeholder="Inserisci la tua password"
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
          />
        </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button type="submit" className="w-full">
          Login
        </Button>
      </div>
    </form>
  )
}

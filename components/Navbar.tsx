"use client"

import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import apiClient from "@/lib/apiClient";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {User2} from "lucide-react";
import Image from "next/image";
import {MainNav} from "@/components/main-nav";

export default function Navbar(){
    const router = useRouter();
    const [isAuthenticated, setAuthenticated] = useState(false);
    const [user,setUser] = useState<{nome: string;cognome:string}|null>(null);

    useEffect(() => {
        const verifyAuth= async ()=>{
            try {
                const response = await apiClient.get("/auth/verify");
                setUser(response.data)
                setAuthenticated(true);
            }catch(e){
                setAuthenticated(false);
                setUser(null);
            }
        };
        verifyAuth();
    },[])

    const handleLogout = async ()=>{
        try {
            await apiClient.post("/auth/logout");
            setAuthenticated(false);
            router.push("/login");
        }catch(e){
            console.error("Logout Fallito",e);
        }
    }

    return(
        <nav className="bg-white shadow-md p-4">
            <div className="flex h-16 items-center j px-4">
                <div>
                    <Image src={"/next.svg"} alt="logo" width={150} height={50} />
                </div>
                    <MainNav className="mx-6" />
                <div className="ml-auto flex items-center space-x-4">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-8 w-40 rounded-2xl">
                                <User2 className="h-6 w-6 text-gray-600" />
                                <span className="text-sm font-medium">{user?.nome} {user?.cognome}</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56" align="end" forceMount>
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                        {user?.nome}
                                    </p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleLogout}>
                                Logout
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </nav>
    )
}
/*{isAuthenticated && (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-40 rounded-2xl">
                <User2 className="h-6 w-6 text-gray-600" />
                <span className="text-sm font-medium">{user?.nome}{user?.cognome}</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                        {user?.nome}
                    </p>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
                Logout
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
)}*/
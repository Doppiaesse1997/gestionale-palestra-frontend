
import ClienteClient from "./components/cliente";
import {cookies} from "next/headers";
import {Cliente} from "@/components/types/InterfacciaCliente";
import {ClientiColum} from "@/app/(dashboard)/(routes)/clienti/components/columns";


export default async function Clienti(){
    const cookieStore=await cookies()
    const jwtToken=cookieStore.get("JWT-TOKEN")
    let clienti : Cliente[]= []
    try{
        const backendBaseUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
        const response = await fetch(`${backendBaseUrl}/clienti`, {
            method: "GET",
            headers: {
                "Cookie":`${jwtToken?.name}=${jwtToken?.value}`
            },
            cache:"no-store"
        });
        const pageData = await response.json();
        clienti = pageData.content as Cliente[];
    }catch(e){
        console.error("errore nel recupero clienti");
    }

    const formattedClienti:ClientiColum[]=clienti.map((item)=>({
        codiceFiscale: item.codiceFiscale,
        nome: item.nome,
        cognome: item.cognome,
        email: item.email
    }))

    return(
        <div className="flex-col">
            <div className="flex-1 space-y-4 p-8 pt-6">
                <ClienteClient data={formattedClienti} />
            </div>
        </div>
    )
}


import {cookies} from "next/headers";
import {ClienteForm} from "@/app/(dashboard)/(routes)/clienti/[codiceFiscale]/components/cliente-form";



const ClientePage = async ({params}:{params: {codiceFiscale:string}})=>{
    const cookieStore=await cookies()
    const jwtToken=cookieStore.get("JWT-TOKEN")
    const {codiceFiscale} = await params

    if(codiceFiscale == "new"){
        return (
        <div className="flex-col">
            <div className="flex-1 space-y-4 p-8 pt-6">
                <ClienteForm initialData={null}/>
            </div>

        </div>
        )
    }

    try{
        const backendBaseUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
        const response = await fetch(`${backendBaseUrl}/clienti/${codiceFiscale}`, {
            method: "GET",
            headers: {
                "Cookie":`${jwtToken?.name}=${jwtToken?.value}`
            },
            cache:"no-store"
        });
        const cliente = await response.json();
        return (
            <div className="flex-1 space-y-4 p-8 pt-6">
                <ClienteForm initialData={cliente} />
            </div>
        )
    }catch(e){
        console.error("errore nel recupero clienti");
    }


}
export default ClientePage
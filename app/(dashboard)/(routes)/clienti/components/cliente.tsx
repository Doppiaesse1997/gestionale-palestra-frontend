"use client"

import {Heading} from "@/components/ui/heading";
import {Button} from "@/components/ui/button";
import {Plus} from "lucide-react";
import {Separator} from "@/components/ui/separator";
import {useParams, useRouter} from "next/navigation";
import {Cliente} from "@/components/types/InterfacciaCliente";
import {ClientiColum, columns} from "@/app/(dashboard)/(routes)/clienti/components/columns";
import {DataTable} from "@/components/ui/data-table";

interface ClienteProps {
    data: ClientiColum[]
}

const ClienteClient:React.FC<ClienteProps> = ({
data
})=>{
    const router = useRouter();
    const params = useParams();
    return (
        <>
            <div className="flex items-center justify-between">
                <Heading
                    title={`Clienti (${data.length})`}
                    description="Gestisci i Clienti"
                />
                <Button onClick={()=>router.push("/clienti/new")}>
                    <Plus className="mr-2 h-4 w-4" />
                    Aggiungi nuovo
                </Button>
            </div>
            <Separator />
            <DataTable
                columns={columns}
                data={data} />
        </>
    )
}
export default ClienteClient;
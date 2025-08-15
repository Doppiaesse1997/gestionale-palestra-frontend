"use client"

import { ColumnDef } from "@tanstack/react-table"


export type ClientiColum = {
    codiceFiscale: string
    nome: string
    cognome: string
    email: string
}

export const columns: ColumnDef<ClientiColum>[] = [
    {
        accessorKey: "codiceFiscale",
        header: "Codice Fiscale",
    },
    {
        accessorKey: "nome",
        header: "Nome",
    },
    {
        accessorKey: "cognome",
        header: "Cognome",
    },
    {
        accessorKey: "email",
        header: "Email",
    }

]
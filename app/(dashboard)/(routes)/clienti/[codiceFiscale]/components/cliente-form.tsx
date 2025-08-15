"use client"
import {Heading} from "@/components/ui/heading";
import {Button} from "@/components/ui/button";
import {Cliente} from "@/components/types/InterfacciaCliente";
import * as z from "zod"
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useEffect, useState} from "react";
import {Separator} from "@/components/ui/separator";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import toast from "react-hot-toast";
import {AlertModal} from "@/components/modals/alert-modal";
import apiClient from "@/lib/apiClient";
import {useParams, useRouter} from "next/navigation";
import {CertificatoMedico} from "@/components/types/InterfacciaCertificatoMedico";
import {addYears, format} from "date-fns";
import {Checkbox} from "@/components/ui/checkbox";
import {DatePickerField} from "@/app/(dashboard)/(routes)/clienti/[codiceFiscale]/components/date-picker-field";
import {Trash} from "lucide-react";



interface ClienteFormProps {
    initialData: Cliente & {
        certificatiMedici: CertificatoMedico[]
    } | null;
}
const formSchema = z.object({
    codiceFiscale: z.string()
        .min(16,{message:"Il codice fiscale deve essere di 16 caratteri"})
        .max(16,{message:"Il codice fiscale deve essere di 16 caratteri"}),
    nome: z.string().min(1,{message:"Nome richiesto"}),
    cognome: z.string().min(1,{message:"Cognome richiesto"}),
    email: z.email({ message: "Formato email non valido" }).nullish().or(z.literal("")),
    telefono: z.string().nullish().or(z.literal("")),
    dataNascita:z.date().nullable().optional(),
    dataIscrizione: z.date().nullable().optional(),
    dataScadenzaIscrizione: z.date().nullable().optional(),
    certificatoMedicoAttivo:z.boolean().optional(),
    dataRicezione: z.date().nullable().optional(),
    dataScadenza: z.date().nullable().optional()
})


type ClienteFormValues = z.infer<typeof formSchema>

export const ClienteForm:React.FC<ClienteFormProps> = ({initialData})=>{
    const [open, setOpen] = useState(false);
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const params = useParams()
    const router = useRouter()

    const title = initialData ? "Modifica Cliente" : "Nuovo Cliente";
    const description = initialData ? "Modifica il cliente" : "Aggiungi un nuovo cliente";
    const toastMessage = initialData ? "Cliente Modificato." : "Cliente Creato.";
    const action = initialData ? "Salva Modifiche" : "Crea";

    const safeDate = (dateValue: string | Date | null | undefined): Date | null => {
        // Gestisce sia stringhe che oggetti Date e ritorna null se il valore non è valido
        if (dateValue instanceof Date) {
            return dateValue;
        }
        return dateValue ? new Date(dateValue) : null;
    };

    const activeCertificato = initialData
        ? initialData.certificatiMedici.find(
            (cert) => cert.dataScadenza && safeDate(cert.dataScadenza)! >= new Date()
        )
        : null;

    const defaultValues = initialData ? {
        ...initialData,
        dataDiNascita: safeDate(initialData.dataDiNascita),
        dataIscrizione: safeDate(initialData.dataIscrizione),
        dataScadenzaIscrizione: safeDate(initialData.dataScadenzaIscrizione),
        certificatoMedicoAttivo: !!activeCertificato,
        dataRicezione: safeDate(activeCertificato?.dataRicezione),
        dataScadenza: safeDate(activeCertificato?.dataScadenza),
    }:{
        codiceFiscale: "",
        nome: "",
        cognome: "",
        email: null,
        telefono: undefined,
        dataIscrizione: new Date(),
        dataScadenzaIscrizione: null,
        dataDiNascita: null,
        // Per i nuovi utenti, la checkbox è false per default
        certificatoMedicoAttivo: false,
        dataRicezione: null,
        dataScadenza: null,
    }


    const form = useForm<ClienteFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })

    const certificatoMedicoAttivo = form.watch("certificatoMedicoAttivo")
    const dataIscrizione = form.watch("dataIscrizione")

    useEffect(() => {
        if(dataIscrizione){
            const dataScadenzaIscrizione = addYears(dataIscrizione,1)
            form.setValue("dataScadenzaIscrizione",dataScadenzaIscrizione)
        }
    },[dataIscrizione,form])



    const onSubmit = async (data:ClienteFormValues) => {
        // 1. Normalizza i dati prima di inviarli
        const cleanedData = {
            ...data,
            email: data.email || "", // Invia una stringa vuota invece di null o undefined
            telefono: data.telefono || "", // Invia una stringa vuota
        };


        try {
            setLoading(true);
            if(initialData){
                await apiClient.put(`/clienti/${params.codiceFiscale}`, cleanedData);
            } else {
                await apiClient.post(`/clienti/new`, cleanedData);
            }
            router.refresh();
            router.push("/clienti");
            toast.success(toastMessage);
        } catch (error) {
            console.error("Errore durante l'invio del form:", error);
            toast.error("Qualcosa è andato storto");
        } finally {
            setLoading(false);
        }
    };

    const onDelete = async () => {
        try {
            setLoading(true);
            await apiClient.delete(`/clienti/${params.codiceFiscale}`)
            router.refresh()
            router.push("/clienti")
            toast.success("Cliente eliminato con successo")

        }catch (error) {
            toast.error("Qualcosa è andato storto");
        }finally {
            setLoading(false)
            setOpen(false);
        }
    }



    return (
        <>
            <AlertModal isOpen={open} onClose={()=>setOpen(false)} onConfirm={onDelete} loading={loading} />
            <div className="flex items-center justify-between">
                <Heading
                    title={title}
                    description={description} />
                <Button
                    disabled={loading}
                    variant="destructive"
                    size="icon"
                    onClick={()=>setOpen(true)}
                >
                    <Trash className="h-4 w-4" />
                </Button>
            </div>
            <Separator />
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
                    <div className="grid grid-cols-3 gap-8">
                        <FormField
                            control={form.control}
                            name="codiceFiscale"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Codice Fiscale
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="Codice Fiscale" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="nome"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Nome
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="Nome" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="cognome"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Cognome
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="Cognome" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="telefono"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Numero di telefono
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="Numero di telefono" value={field.value || ""} onChange={field.onChange} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Indirizzo email
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="email" value={field.value || ""} onChange={field.onChange} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DatePickerField
                            control={form.control}
                            name="dataNascita"
                            label="Data di nascita"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-8">
                        <FormField
                            control={form.control}
                            name="certificatoMedicoAttivo"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Certificato Medico?
                                    </FormLabel>
                                    <FormControl>
                                        <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {certificatoMedicoAttivo && (
                            <>
                                <DatePickerField
                                    control={form.control}
                                    name="dataRicezione"
                                    label="Data Ricezione"
                                />
                                <DatePickerField
                                    control={form.control}
                                    name="dataScadenza"
                                    label="Data Scadenza Certificato" />

                            </>
                        )}
                    </div>
                    <div className="grid grid-cols-3 gap-8">
                        <DatePickerField
                            control={form.control}
                            name="dataIscrizione"
                            label="Data Iscrizione"
                        />
                        <DatePickerField
                            control={form.control}
                            name="dataScadenzaIscrizione"
                            label="Data Scadenza Iscrizione"
                        />

                    </div>
                    <Button disabled={loading} className="ml-auto" type="submit">
                        {action}
                    </Button>
                </form>
            </Form>
        </>
    )
}
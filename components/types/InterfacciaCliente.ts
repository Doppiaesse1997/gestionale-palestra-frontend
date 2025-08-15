import {CertificatoMedico} from "@/components/types/InterfacciaCertificatoMedico";

export interface Cliente {
    codiceFiscale: string,
    nome: string,
    cognome: string,
    email: string,
    telefono: string,
    dataIscrizione: Date;
    dataScadenzaIscrizione: Date;
    dataDiNascita: Date;
    certificatiMedici: CertificatoMedico[]
}
import {Cliente} from './InterfacciaCliente';

export interface CertificatoMedico {
    id: number;
    dataRicezione: Date;
    dataScadenza: Date;
    cliente: Cliente
}
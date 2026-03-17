import { medicos } from "./medico.model.js";
import { pacientes } from "./paciente.model.js";

const consultas = [
    { 
        id: 1, 
        pacienteId: 1, 
        medicoId: 1, 
        data: new Date("2024-05-20T10:00:00"), 
        status: 'agendada' 
    },
    { 
        id: 2, 
        pacienteId: 3, 
        medicoId: 2, 
        data: new Date("2024-05-21T14:30:00"), 
        status: 'agendada' 
    },
    { 
        id: 3, 
        pacienteId: 2, 
        medicoId: 5, 
        data: new Date("2024-05-22T08:00:00"), 
        status: 'cancelada' 
    },
    { 
        id: 4, 
        pacienteId: 5, 
        medicoId: 1, 
        data: new Date("2024-05-23T16:00:00"), 
        status: 'agendada' 
    },
    { 
        id: 5, 
        pacienteId: 4, 
        medicoId: 3, 
        data: new Date("2024-05-24T11:15:00"), 
        status: 'agendada' 
    }
];


export class Consulta{


    constructor(id, pacienteId, medicoId, status = 'agendada'){

        this.id = id
        this.pacienteId = pacienteId
        this.medicoId = medicoId
        this.data = new Date()
        this.status = status
    }

    static listarConsultas(){

        const consultasFormatadas = []
        
        
        consultas.forEach((consulta) => {
            const consultaFormatada = {
                nomeMedico: medicos.find(medico => medico.id == consulta.medicoId).nome,
                nomePaciente: pacientes.find(paciente => paciente.id == consulta.pacienteId).nome,
                data: consulta.data.toLocaleDateString(),
                id: consulta.id
            }

            consultasFormatadas.push(consultaFormatada)
        })

        return consultasFormatadas
    }

    static deletarConsulta(id){

        console.log(consultas)

        consultas.map((consulta, index) => {
            if(consulta.id == id){
                consultas.splice(index, 1 )
                return
            }
        })

        console.log(consultas)
    }






}
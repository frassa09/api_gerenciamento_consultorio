export const pacientes = [
    { id: 1, nome: "Ana Oliveira", telefone: "11988887777" },
    { id: 2, nome: "Bruno Costa", telefone: "21977776666" },
    { id: 3, nome: "Carla Souza", telefone: "31966665555" },
    { id: 4, nome: "Daniel Lima", telefone: "41955554444" },
    { id: 5, nome: "Elena Martins", telefone: "51944443333" }
];

export class Paciente{

    constructor(id, nome, telefone){
        this.id = id
        this.nome = nome
        this.telefone = telefone
    }

    static listarTodos(){
        return pacientes
    }

    cadastrarPaciente(){
        pacientes.push(this)
    }
}


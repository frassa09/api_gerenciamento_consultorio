const pacientes = []

export class Paciente{

    constructor(id, nome, telefone){
        this.id = id
        this.nome = nome
        this.telefone = telefone
    }

    listarTodos(){
        return pacientes
    }

    cadastrarPaciente(){
        pacientes.push(this)
    }
}
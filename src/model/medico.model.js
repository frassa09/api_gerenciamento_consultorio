export const medicos = [
    { id: 1, nome: "Dr. Arnaldo Rocha", especialidade: "Cardiologia" },
    { id: 2, nome: "Dra. Beatriz Lins", especialidade: "Pediatria" },
    { id: 3, nome: "Dr. Caio Castro", especialidade: "Ortopedia" },
    { id: 4, nome: "Dra. Denise Ferreira", especialidade: "Dermatologia" },
    { id: 5, nome: "Dr. Eduardo Moraes", especialidade: "Neurologia" },
    { id: 6, nome: "Dra. Fernanda Souza", especialidade: "Ginecologia" },
    { id: 7, nome: "Dr. Gustavo Henrique", especialidade: "Psiquiatria" },
    { id: 8, nome: "Dra. Helena Silveira", especialidade: "Oftalmologia" }
]

export class Medico{

    constructor(id, nome, especialidade){
        this.id = id
        this.nome = nome
        this.especialidade = especialidade
    }

    static listarTodos(){
        return medicos
    }
    
    static filtrarPorEspecialidade(especialidade){

        const medicosFiltrados = medicos.filter((medico) => medico.especialidade.toLowerCase() == especialidade.toLowerCase())

        return medicosFiltrados
    }

    cadastrarMedico(){
        medicos.push(this)
    }

    
}
import { Paciente } from "../model/paciente.model.js"

export const pacienteController = {

    listarPacientes: (req, res) => {
        res.json(Paciente.listarTodos())
    },

    cadastrarPaciente: (req, res) => {

        const { id, nome, telefone } = req.body

        const paciente = new Paciente(id, nome, telefone)

        paciente.cadastrarPaciente()

        res.json(`Paciente cadastrado com sucesso`)
    }
}
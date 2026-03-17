import { Medico } from "../model/medico.model.js"


export const medicoController = {

    listarMedicos: (req, res) => {

        res.json(Medico.listarTodos())
    },

    filtrarPorEspecialidade: (req, res) => {

        const { especialidade } = req.query

        const medicosFiltrados = Medico.filtrarPorEspecialidade(especialidade)

        res.json(medicosFiltrados)
    },

    cadastrarMedico: (req, res) => {

        const { id, nome, especialidade } = req.body

        const medico = new Medico(id, nome, especialidade)

        medico.cadastrarMedico()

        res.json(`Médico(a) ${  medico.nome  } cadastrado com sucesso`)
    }
}
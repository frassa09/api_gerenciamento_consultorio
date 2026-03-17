import { Consulta } from "../model/consulta.model.js"


export const consultaController = {

    listarConsultas: (req, res) => {

        res.json(Consulta.listarConsultas())
    },

    deletarConsultas: (req, res) => {

        const { id } = req.params

        Consulta.deletarConsulta(id)

        res.json(`Consulta de id ${id} deletada com sucesso`)
    }
}
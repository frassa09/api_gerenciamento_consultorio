import express from 'express'
import { pacienteController } from './controller/paciente.controller.js'
import { medicoController } from './controller/medico.controller.js'
import { consultaController } from './controller/consulta.controller.js'

const app = express()

app.use(express.json())

//Pacientes

app.get('/pacientes', pacienteController.listarPacientes)

app.post('/pacientes', pacienteController.cadastrarPaciente)


//Médicos

app.get('/medicos', medicoController.listarMedicos)

app.get('/medicos/filtrar', medicoController.filtrarPorEspecialidade)

app.post('/medicos', medicoController.cadastrarMedico)

//Consultas

app.get('/consultas', consultaController.listarConsultas)

app.delete('/consultas/:id', consultaController.deletarConsultas)




app.listen(3000)
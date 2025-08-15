import express, { request, response } from "express"
const app = express()
app.use(express.json())


const users = []

// Enviar, listar
app.get("/usuarios", (req, res) => { 
    
    res.status(200).json(users)
} )

// criar
app.post("/usuarios", (req, res) =>{ 
    users.push(req.body)
    res.status(201).json({mensage: "Usuário criado com sucesso"})
})

app.listen(3000)
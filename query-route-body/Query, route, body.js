/*
    Jeito de envio de informações com
        - Query Params - coloco pelo navegador // http://localhost:3000/usuarios?Nome=Daniel&Idade=34
        - Route Params -> app.get("/usuarios/:abacate" 
        - Body Params -> app.use(express.json()) 



        import express, { request, response } from "express"


const app = express()
app.use(express.json()) // no body params

app.get("/usuarios/:abacate" /*route params*/, (req, res) => { // criação da primeira rota, é uma rota que.. assim que vc acessar a porta 3000 que o meu servidor 
                                     // https://localhost:3000/usuarios, estou simplesmente respondendo com uma mensagem
    console.log(req) 
    res.send("Óla, rota acessada com sucesso!")
} )

app.post("/usuarios", (req, res) =>{ // query params
    console.log(req)
    res.send("Óla")
})

app.listen(3000) // subir o servidor na porta 3000 (três mil)

// comando pro terminal atualizar automatico // node --watch server.js




*/


/*
CRUD
    -CRATE - CRIAR 
    -READ - LER
    -UPDATE - EDITAR
    -DELETE - DELETAR



*/
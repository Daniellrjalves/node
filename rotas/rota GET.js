/*
    -Criando rota do tipo GET -> enviar, listar, mostrar a lista de usuários

    import express from "express" - importar o express


    const app = express() - colocar dentro de uma variável

    app.get("/usuarios", ()) - tenho que colocar a rota e uma arrow function e dentro dela tem dois parametros (requisição e resposta)
                               mais conhecido com (req, res)
                                                            - req -> requisição
                                                            - res -> resposta


    app.listen(3000)



    Obs: O navegador só acessa rota GET




    ROTA GET

    import express, { request, response } from "express"


    const app = express()


    app.get("/usuarios", (req, res) => { // criação da primeira rota, é uma rota que.. assim que vc acessar a porta 3000 que o meu servidor 
                                        // https://localhost:3000/usuarios, estou simplesmente respondendo com uma mensagem

        res.send("Óla, rota acessada com sucesso!")
    } )

    app.listen(3000) // subir o servidor na porta 3000 (três mil)





 */

    import express, { request, response } from "express"


    const app = express()


    app.get("/usuarios", (req, res) => { // criação da primeira rota, é uma rota que.. assim que vc acessar a porta 3000 que o meu servidor 
                                        // https://localhost:3000/usuarios, estou simplesmente respondendo com uma mensagem

        res.send("Óla, rota acessada com sucesso!")
    } )

    app.listen(3000) // subir o servidor na porta 3000 (três mil)
const express = require('express'); // importando o express

// criando servidor usando express
const app = express(); 

app.use(express.json()); // para o servidor entender o formato json, middleware para processar o corpo da requisição

// criando rota principal (/)
//estrutura: servidor.verbo (c"caminho", (rec , res) => {Função})

// req entra no servidor
// res sai do servidor
app.get ("/", (req,res) =>{res.send("API de Filmes")})

//criação da porta , definir onde o servidor vai rodar.


const PORT = 3000;

//Servidor ( app), escute (listen)
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})

//criando um mini banco de dados , array de objetos [{},{},{}]

const filmes = [
    {
        id: 1,
        titulo: "O Poderoso Chefão",
        genero: "Drama",
        ano: 1972
    },
    {
        id: 2,
        titulo: "O Poderoso Chefão II",
        genero: "Drama",
        ano: 1974
    },
    {
        id: 3,
        titulo: "O Poderoso Chefão III",
        genero: "Drama",
        ano: 1990,

        id: 4,
        titulo: "O Senhor dos Anéis: A Sociedade do Anel",
        genero: "Fantasia",
        ano: 2001,

        id: 5,
        titulo: "O Senhor dos Anéis: As Duas Torres",
        genero: "Fantasia",
        ano: 2002,

        id: 6,
        titulo: "O Senhor dos Anéis: O Retorno do Rei",
        genero: "Fantasia",
        ano: 2003

    },
];

//criando rota para listar os filmes

app.get("/filmes", (req,res) => {
    res.json(filmes);

});

///// criando uam rota para mostrar os fimes 

app.get("/filmes/:id", (req,res) => {
    res.json(filmes);
});

//......parametros de rota 
// o id vem da url. tudo que vem de url vem como texto (string)


app.get("/filmes/:id",(req,res) => {
    const idQueFoiPegoNaURL = Number(req.params.id); // serve para guardar os ids e convertendo o id para numero

   const filmeEncontrado = filmes.find((filme) => filme.id === idQueFoiPegoNaURL); // find para encontrar o filme que tem o id igual ao id que foi pego na url
   
    // id 7 (numero) é diferente de id"7" (string, texto) , por isso a conversão para numero

    //retorne me formato Json
    res.json(filmeEncontrado);

    // adicionar um objeto no final do array de filmes

//apagou este =>//filmes.push(req.body); // req.body é o corpo da requisição, onde vem os dados do filme que queremos adicionar
//apagou este => //res.send("Filme adicionado com sucesso"); // envie uma msg confirmando o cadastro
// ........ Postman é uma ferramenta para testar as rotas do servidor, enviar requisições e ver as respostas.



});
app.post("/filmes", (req,res) => {
    const novoFilme = {

        id: filmes.length + 1, // id é o tamanho do array + 1, para garantir que seja um id unico
        titulo: req.body.titulo, // titulo do filme vem do corpo da requisição
        genero: req.body.genero, // genero do filme vem do corpo da requisição
        
    }

    filmes.push(novoFilme);
     res.send(`O Filme ${novoFilme.titulo} foi cadastrado com sucesso`);
});

// ............... Rota : criando rota de séries .....
//banco de dados ficticio para séries 

const series = [
    {
        id: 1,
        titulo: "Breaking Bad",
        genero: "Drama",
        ano: 2008
    },
    {
        id: 2,
        titulo: "Game of Thrones",
        genero: "Fantasia",
        ano: 2011,
    },
    {
        id: 3,
        titulo: "Mentalista",
        genero: "Drama",
        ano: 2008
    },
];


//rota para listar as séries
app.get("/series", (req,res) => {
    res.send(series);
});

//rota para cadastrar uma nova serie

app.post("/series", (req,res) => {
    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero,
    }

    series.push(novaSerie);
    res.send(`A série ${novaSerie.titulo} foi cadastrada com sucesso`);


})






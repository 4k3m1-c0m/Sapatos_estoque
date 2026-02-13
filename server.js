const http = require('http');//importa o módulo nativo "http"
const colors = require('colors');//importa o módulo colors
const fs = require('fs');//importa módulo File System para ler arquivos
const path = require('path');//importa módulo para "caminho" e (rotas se for express)

//simular dados de um banco de dados
const dados = [
  { id: 1, modelo: "Nike Air Max", preco: 599.90 },
  { id: 2, modelo: "Adidas Ultraboost", preco: 649.90 },
  { id: 3, modelo: "Puma RS-X", preco: 499.90 },
  { id: 4, modelo: "Nike Revolution 6", preco: 349.90, tamanho: 39, estoque: 15 },
  { id: 5, modelo: "Adidas Forum Low", preco: 579.90, tamanho: 43, estoque: 6 },
  { id: 6, modelo: "Vans Old Skool", preco: 399.90, tamanho: 42, estoque: 20 }
];

//criar o servidor
//função callback que recebe a requisição (req) e a resposta (res)
// req (Request): informações sobre o pedido do usuário.
// res (Response): objeto para enviar a resposta de volta ao usuário.
const server = http.createServer((req, res) =>{

        //log para ver qual URL está sendo acessada no terminal
        console.log(`Requisição recebida: ${req.url}`.green);


       // roteamento simple (caminho da URL)
    if (req.url === '/'){
        //lê o arquio 'index.html' que estána pasta "public"
        const filePath = path.join(__dirname, 'public' , 'index.html');

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Erro do servidor');
            }else {
                res.writeHead(200, {'Content-Type': 'text/ html; charset=utf-8'});
                res.end(content);
            }
        });
    } 

    //rota da API retorna a tabela em formato JSON
    //localhost:3000/api/jogos que pode ser consumida no front-end
    else if (req.url === '/api/jogos'){
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify(jogos));
    }

     else {
        const file404 = path.join(__dirname, 'public', '404.html');

        fs.readFile(file404, 'utf8', (err, content) => {
            if (err) {
                console.log(`Erro ao ler 404.html: ${err}`.red);
                res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
                res.end(`Erro! O servidor tentou ler o arquivo aqui: ${file404} e não conseguiu.`);
            } else {
                console.log('Arquivo 404.html carregado com sucesso!'.green);
                res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(content);
            }
        });
    }
});
    

//configurar a porta do servidor
const PORT = 3000;

//iniciar o servidor usar o listem para ouvir a porta
server.listen(PORT, () => {
    console.log(`Servidor Rodando http://localhost:${PORT}`.green.bold);
});
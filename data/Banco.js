// Banco de dados simulado.
// Aqui vamos fazer uma simulação simples de um banco de dados, utilizando um objeto contatos para salvar os dados dos contatos.

// esse banco de dados, funciona apenas para simular um armazenamento simples, ele pega os dados do objeto contato e coloca num array
// chamado contatos. E para passar os dados para serem exibibidos na tela, usamos a função getContatos que retorna o array contatos.
// resumindo o banco de dados é apenas um array que salva os contatos.

// sem isso não ia funcionar a parte de adicionar contatos e listar os contatos na tela.
// a não ser, usando um banco real como firebase ou outro.

// Cada contato terá os seguintes atributos: id, nome, telefone, email, observacao e endereco.
// Alguns contatos salvos de inicio.
// dados diretamente do spotify.

let contatos = [{
    id: 1,
    nome: "Zé Ramalho",
    telefone: "(69) 99234-5678",
    email: "ze@gmail.com",
    observacao: "observação do Zé Ramalho",
    endereco: "Rua do chão de giz, 1997",
},
{
    id: 2,
    nome: "Reginaldo Rossi",
    telefone: "(69) 99876-5432",
    email: "rossi@gmail.com",
    observacao: "observação do Reginaldo Rossi",
    endereco: "Rua dos garçons, 1987",
},
{
    id: 3,
    nome: "Kurt Cobain",
    telefone: "(69) 99765-4321",
    email: "cobain@gmail.com",
    observacao: "observação do Kurt Cobain",
    endereco: "Rua dos something in that way, 1991",
},
{
    id: 4,
    nome: "Freddie Mercury",
    telefone: "(69) 99654-3210",
    email: "fred@gmail.com",
    observacao: "observação do Freddie Mercury",
    endereco: "Rua do bohemian Rhapsody, 1975",
}
];


export function getContatos() {
    return contatos;
}
// função para adicionar um novo contato ao "banco de dados".
// recebe como parâmetro um objeto novoContato com os dados do contato a ser adicionado.
// recebe um id automático baseado em quantos contatos já existem no array.
// esse id é para usar como key na hora de renderizar a lista la em Contact.js.
export function adicionarContato(novoContato) {
    novoContato.id = contatos.length + 1;
    contatos.push(novoContato);
}

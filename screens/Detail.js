// importando os componentes necessários do react native.
import { View, Text, TouchableOpacity } from "react-native";



export default function Detail(props) {

    // pegando os parâmetros passados pela navegação.
    // props.route.params serve para pegar pegar os dados enviados para essa tela através do navigate.
    // caso não tenha parâmetros, define como um objeto vazio.
    // esse ?? antes das chaves é para que caso não haja parâmetros para se pegar ou seja ele estiver sem valor, ele vai definir o paraâmetro como um objeto vazio.
    // assim evitamos erros de undefined. Sem isso, caso nenhum contato seja selecionado e fosse tentado acessar os detalhes, daria erro.
    // pois os nomes, telefones e etc seriam indefinidos.
    const parametros = props.route.params ?? {};
    const { nome, telefone, email, observacao, endereco } = parametros;


    // verificação simples para caso nenhum contato seja selecionado.
    // se nenhum contato for selecionado, mostra uma mensagem simples na tela.
    // isso é para evitar que a tela fique vazia caso nenhum contato seja selecionado.
    if (!nome && !telefone && !email && !observacao && !endereco) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: 20 }}>Nenhum contato selecionado.</Text>
            </View>
        );
    }


    // retorno do componente Detail.
    // mostra os detalhes do contato selecionado.
    // os dados que são mostrados são os que foram passados pela navegação.
    // tem uma estilização simples.
    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18 }}>Tela de Detalhes</Text>
            <Text>Nome: {nome}</Text>
            <Text>Telefone: {telefone}</Text>
            <Text>E-mail: {email}</Text>
            <Text>Endereço: {endereco}</Text>
            <Text>Observação: {observacao}</Text>

            {/* botão para voltar para a tela de contatos, com a mesma estilização dos outros botões */}
            <TouchableOpacity
                style={{
                    padding: 12,
                    backgroundColor: "#276f9fff",
                    borderRadius: 5,
                    marginTop: 10,
                    alignItems: "center",
                }}
                onPress={() => {
                    // navega de volta para a tela de contatos.
                    // mais uma vez usamos o navigate para navegar entre as telas levando as propriedades.
                    props.navigation.navigate("Contatos");
                }}
            >
                <Text style={{ fontSize: 18, color: "#ddd" }}>Voltar para contatos</Text>
            </TouchableOpacity>
        </View>
    );

};

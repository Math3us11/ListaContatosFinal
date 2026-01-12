// importes que serão utilizados
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { getContatos } from "../data/Banco";
import { useIsFocused } from "@react-navigation/native";
import { useState, useEffect } from "react";

export default function Contact(props) {

    // estado de uso para guardar a lista de contatos
    // sempre que for adicionado um novo contato, a lista já atualiza automaticamente.
    // sem isso a lista não atualizaria e necesseria um refresh manual(um f5) que ia necessitar recarregar a pagina inteira.
    const [lista, setLista] = useState([]);


    // useIsFocused é um hook do react que faz com que toda hora que ativar essa tela ele vai atualizar automático 
    const telaFocada = useIsFocused();

    useEffect(() => {
        let dados = getContatos();
        setLista(dados);
    }, [telaFocada]);


    // retorno do componente Contact.
    // esse componente vai listar a lista de contatos e o botão para ver detalhes.
    // vai ter uma estilização simples.
    // usa um ScrollView para permitir rolagem caso a lista seja maior que a tela.
    // sem o scrollView, a lista ficaria cortada caso tivesse muitos contatos.
    // achei melhor usar o ScrollView aqui ao invés do FlatList, porque a lista de contatos não vai ser tão grande assim mas não muda muito.
    return (
        <ScrollView style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 12 }}>Lista de Contatos</Text>

            {/*
            um map para percorrer a lista de contatos e mostrar na tela todos os contatos presente em contato.
            map é muito importante pra fazer essa renderização de listas no react.
            sem ele não teria como renderizar a lista dinamicamente.
            */}
            {lista.map((contato) => {
                return (
                    // aqui que cada contato é renderizado na tela.
                    // usamos o contato.id para definir uma key para os contatos.
                    // para evitar erros de key duplicada no react e ajudar o react a identificar cada item unicamente.
                    // exibimos o nome e telefone do contato que são os principais dados e "obrigatorios".
                    <View key={contato.id} style={{ marginTop: 15 }}>
                        <Text style={{ fontSize: 18 }}>Nome: {contato.nome}</Text>
                        <Text style={{ color: "#555" }}>Telefone: {contato.telefone}</Text>

                        {/* 
                        botão para ver detalhes do contato.
                        botão usa o navigate e leva para a tela detalhes.
                        esse botão passa os dados do contato selecionado para a tela detelhes.
                        usei o TouchableOpacity para fazer o botão.
                        porque o Button padrão do react native é muito limitado em estilização e achei que ficaria mais legal mesmo com uma estilização basica.
                        */}
                        <TouchableOpacity

                            onPress={() => {

                                {/* Aqui pegamos as props (nome, telefone e etc) e enviamos para o detail.js atraves do navigate */ }
                                props.navigation.navigate("Detalhes", {
                                    nome: contato.nome,
                                    telefone: contato.telefone,
                                    email: contato.email,
                                    observacao: contato.observacao,
                                    endereco: contato.endereco,
                                });
                            }}

                            style={{
                                // estilização bem simples do botão, praticamente uma cor diferente, uma borda arrendondada, um padding, um margin top e alinha o texto no centro.
                                padding: 12,
                                backgroundColor: "#276f9fff",
                                borderRadius: 5,
                                marginTop: 10,
                                alignItems: "center",
                            }}

                        >

                            <Text style={{ fontSize: 18, color: "#ddd" }}> Detalhes </Text>

                        </TouchableOpacity>

                    </View>
                );
            })}
        </ScrollView>
    );
}
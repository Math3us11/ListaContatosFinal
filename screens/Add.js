// importes que serão utilizados
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { adicionarContato } from "../data/Banco";

export default function Add() {

    // useStates que vão guardar os valores dos campos do formulário
    // nome, telefone, email, observação e endereço.
    const [nome, setNome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [email, setEmail] = useState("");
    const [observacao, setObservacao] = useState("");
    const [endereco, setEndereco] = useState("");


    // função para salvar o contato pegando os valores das useStates
    function salvarContato() {

        // validação simples para garantir que nome e telefone não estejam vazios.
        // para evitar contatos sem informações básicas e também porque essas 2 são as que ficam na "vitrine" na tela Contact.js e
        //  ficaria não muito bonito se estivesse elas.
        if (nome === "" || telefone === "") {
            alert("Nome e telefone são obrigatórios!");
            return;
        }

        // salva os dados da useStates em um objeto novoContato.
        // que depois será enviado para o banco de dados simulado como um "contato".
        let novoContato = {
            nome: nome,
            telefone: telefone,
            email: email,
            observacao: observacao,
            endereco: endereco,
        };

        // chama a função adicionarContato do banco de dados simulado.
        // envia as props do novo contato e salva no "banco de dados".
        // depois mostra um alert de sucesso.
        adicionarContato(novoContato);
        alert("Contato adicionado com sucesso!");

        // limpar os campos depois de adicionar.
        setNome("");
        setTelefone("");
        setEmail("");
        setObservacao("");
        setEndereco("");

    }


    // retorno do componente Add.
    // tem uma estilização simples com campos de texto e um botão para salvar o contato.
    // possui também inputs que trabalham com as useStates criadas acima.
    // ao clicar no botão salvar, chama a função salvarContato criada acima que salva no banco.
    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18 }}>Adicionar novo contato</Text>

            {/* campos de texto para preencher os dados do novo contato.
                aqui serão preenchidos os dados dos contatos
                todos com o seu nome e placeholder */}

            <Text>Nome:</Text>
            {/* toda vez que o texto mudar, atualiza a useState nome com o setNome */}
            <TextInput
                placeholder="Digite o nome"
                value={nome}
                onChangeText={(texto) => {
                    setNome(texto);
                }}
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
            />

            <Text>Telefone:</Text>
            {/* toda vez que o texto mudar, atualiza a useState telefone com o setTelefone */}
            <TextInput
                placeholder="Digite o telefone"
                value={telefone}
                onChangeText={(texto) => {
                    setTelefone(texto);
                }}
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
            />

            <Text>E-mail:</Text>
            {/* toda vez que o texto mudar, atualiza a useState email com o setEmail */}
            <TextInput
                placeholder="Digite o E-mail"
                value={email}
                onChangeText={(texto) => {
                    setEmail(texto);
                }}
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
            />

            <Text>Endereço:</Text>
            {/* toda vez que o texto mudar, atualiza a useState endereco com o setEndereco */}
            <TextInput
                placeholder="Digite o endereço"
                value={endereco}
                onChangeText={(texto) => {
                    setEndereco(texto);
                }}
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
            />

            <Text>Observação:</Text>
            <TextInput
                placeholder="Digite a observação"
                value={observacao}
                onChangeText={(texto) => {
                    setObservacao(texto);
                }}
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
            />

            {/* botão para salvar o contato, com uma estilização padrão igual aos outros botões.
                aqui o botão é utilizado para chamar a função "salvarContato" que pegar os dados das useStates que foram preenchidas pelos textinput
                e cria um novo contato no banco simulado (Banco.js) atravez de uma outra função chamada "adicionaContato" */}
            <TouchableOpacity
                style={{
                    padding: 12,
                    backgroundColor: "#276f9fff",
                    borderRadius: 5,
                    marginTop: 10,
                    alignItems: "center",
                }}
                onPress={salvarContato}
            >
                <Text style={{ fontSize: 18, color: "#ddd" }}>Salvar Contato</Text>
            </TouchableOpacity>

        </View>
    );
};
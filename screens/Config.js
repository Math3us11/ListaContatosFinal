import { View, Text } from "react-native";

// componente simples para a tela de configurações.
// atualmente apenas exibe um texto indicando que é a tela de configurações.
// tem uma estilização básica para centralizar o texto na tela e exibi o nome "Tela de Configuração".

export default function ConfigScreen() {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 20 }}>Tela de Configurações</Text>
        </View>
    );
}

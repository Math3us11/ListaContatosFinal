// importações necessárias para a navegação entre telas
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// aqui importamos as telas do aplicativo
// cada tela vem como um componente separado.
import Add from "./screens/Add";
import Contact from "./screens/Contact";
import Detail from "./screens/Detail";
import Config from "./screens/Config";

// criação do navegador de abas
// Tab navigator que cria uma barra de navegação na parte de baixo da tela.
const Tab = createBottomTabNavigator();


// componente principal do aplicativo
// aqui é definido o container de navegação e as telas que compõem o aplicativo.
export default function App() {
  return (
    // container de navegação que permite a navegação de uma tela para outra.
    // sem ele, a navegação não funcionaria.
    // aqui ele tem o Tab.Navigator que define as abas de navegação, resumidamente a barra de naveção na parte de baixo.
    // dentro do Tab.Navigator, definimos cada tela com o Tab.Screen, fazendo com que cada tela esteja com seu proprio componente.
    // quando clicar em uma aba na barra de navegação, ele vai renderizar o componente.
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Contatos" component={Contact} />
        <Tab.Screen name="Adicionar" component={Add} />
        <Tab.Screen name="Detalhes" component={Detail} />
        <Tab.Screen name="Configurações" component={Config} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
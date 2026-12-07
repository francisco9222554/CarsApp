import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: () => <Entypo name="home" size={24} color="black" />,
        }}
      />

      <Tabs.Screen
        name="Detalhes"
        options={{
          headerShown: false,
          tabBarIcon: () => <Entypo name="trophy" size={24} color="black" />,
        }}
      />

      <Tabs.Screen
        name="Sobre"
        options={{
          headerShown: false,
          tabBarIcon: () => (
            <FontAwesome5 name="flag-checkered" size={24} color="black" />
          ),
        }}
      />
    </Tabs>
  );
}

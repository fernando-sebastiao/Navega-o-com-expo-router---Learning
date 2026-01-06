import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="shopping-bag" size={size} color={color} />
          ),
          tabBarLabel: "Pedido",
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="shopping-bag" size={size} color={color} />
          ),
          tabBarLabel: "Produtos",
        }}
      />
      <Tabs.Screen
        name="product"
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tabs>
  );
}

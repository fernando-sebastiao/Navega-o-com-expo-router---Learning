import { MaterialIcons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
export default function DrawerLayout() {
  return (
    <GestureHandlerRootView>
      <Drawer screenOptions={{ title: "Ibay" }}>
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: "Inicio",
            drawerIcon: ({ color }) => (
              <MaterialIcons name="home" size={20} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="configs"
          options={{
            drawerLabel: "Configurações",
            drawerIcon: ({ color }) => (
              <MaterialIcons name="settings" size={20} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View } from "react-native";
import Cesta from "./src/telas/Cesta";
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_700Bold,
  Montserrat_400Regular_Italic,
} from "@expo-google-fonts/montserrat";

export default function App() {
  const [fontsCarregadas] = useFonts({
    Montserrat_400Regular: Montserrat_400Regular,
    Montserrat_700Bold: Montserrat_700Bold,
  });

  if (!fontsCarregadas) {
    return <View />;
  }

  return (
    <SafeAreaView>
      <StatusBar />
      <Cesta />
    </SafeAreaView>
  );
}



import { useState } from "react";
import { View, StyleSheet } from "react-native";
import CampoFormulario from "@/components/CampoFormulario";

export default function Index() {
  const [respuesta, setRespuesta] = useState([]);

  return (
    <View style={styles.container}>
      <CampoFormulario 
        onChangeText1={setRespuesta} 
        text="XD"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

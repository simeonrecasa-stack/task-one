import { useRouter } from "expo-router";
import { Button, ImageBackground, StyleSheet, Text, View } from "react-native";

export default function Main() {
  const router = useRouter();
  const backgroundImage = {
    uri: "https://ccitraining.edu/wp-content/uploads/2024/01/Difference-Between-ICT-and-IT.webp",
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="cover">
      <View style={styles.overlay}>
        <Text style={styles.title}>SAAN KA BUMABANGON?</Text>
        <Button title="Logout" onPress={() => router.replace("/")} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)", // optional dark overlay for text readability
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
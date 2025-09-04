import { View, Text, StyleSheet, Button } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>HARDEST MF</Text>
      <Text style={styles.subtitle}>
        Track your workouts, diet, sleep, and progress photos daily.
      </Text>

      <View style={styles.buttonContainer}>
        <Link href="/journal" asChild>
          <Button title="Go to Journal" color="#1DB954" />
        </Link>
      </View>

      <View style={styles.buttonContainer}>
        <Link href="/search" asChild>
          <Button title="Search Entries" color="#1DB954" />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 16,
  },
  buttonContainer: {
    width: "80%",
    marginBottom: 16,
  },
});

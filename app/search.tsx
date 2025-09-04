import { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SearchEntries() {
  const [date, setDate] = useState("");
  const [entry, setEntry] = useState<any>(null);

  const searchEntry = async () => {
    const w = await AsyncStorage.getItem(`workout-${date}`);
    const d = await AsyncStorage.getItem(`diet-${date}`);
    const s = await AsyncStorage.getItem(`sleep-${date}`);
    const p = await AsyncStorage.getItem(`photo-${date}`);

    setEntry({ workout: w, diet: d, sleep: s, photo: p });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Search Journal</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter date (YYYY-MM-DD)"
        placeholderTextColor="#666"
        value={date}
        onChangeText={setDate}
      />
      <Button title="Search" onPress={searchEntry} color="#1DB954" />

      {entry && (
        <View style={styles.card}>
          <Text style={styles.title}>Workout</Text>
          <Text style={styles.content}>{entry.workout || "No entry"}</Text>

          <Text style={styles.title}>Diet</Text>
          <Text style={styles.content}>{entry.diet || "No entry"}</Text>

          <Text style={styles.title}>Sleep</Text>
          <Text style={styles.content}>{entry.sleep || "No entry"}</Text>

          {entry.photo && (
            <>
              <Text style={styles.title}>Photo</Text>
              <Image source={{ uri: entry.photo }} style={styles.image} />
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#000", flexGrow: 1 },
  header: { fontSize: 26, fontWeight: "700", textAlign: "center", marginBottom: 20, color: "#fff" },
  input: { borderWidth: 1, borderColor: "#333", borderRadius: 8, padding: 10, color: "#fff", backgroundColor: "#111", marginBottom: 12 },
  card: { backgroundColor: "#111", padding: 16, marginTop: 20, borderRadius: 14 },
  title: { fontSize: 18, fontWeight: "600", marginTop: 12, color: "#fff" },
  content: { fontSize: 15, color: "#ccc", marginTop: 4 },
  image: { width: "100%", height: 200, borderRadius: 10, marginTop: 12 },
});

import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

export default function Journal() {
  const today = new Date().toISOString().split("T")[0];

  const [workout, setWorkout] = useState("");
  const [diet, setDiet] = useState("");
  const [sleep, setSleep] = useState("");
  const [running, setRunning] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    loadToday();
  }, []);

  const loadToday = async () => {
    const w = await AsyncStorage.getItem(`workout-${today}`);
    const d = await AsyncStorage.getItem(`diet-${today}`);
    const s = await AsyncStorage.getItem(`sleep-${today}`);
    const p = await AsyncStorage.getItem(`photo-${today}`);
    const r = await AsyncStorage.getItem(`running-${today}`);
    if (w) setWorkout(w);
    if (d) setDiet(d);
    if (s) setSleep(s);
    if (p) setPhoto(p);
    if (r) setPhoto(r);
  };

  const saveEntry = async () => {
    await AsyncStorage.setItem(`workout-${today}`, workout);
    await AsyncStorage.setItem(`diet-${today}`, diet);
    await AsyncStorage.setItem(`sleep-${today}`, sleep);
    await AsyncStorage.setItem(`sleep-${today}`, running);
    if (photo) await AsyncStorage.setItem(`photo-${today}`, photo);
    alert("Today's entry saved ✅");
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Camera permission required");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setPhoto(uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Daily Journal</Text>
      <Text style={styles.subHeader}>{today}</Text>

      {/* Workout */}
      <View style={styles.card}>
        <Text style={styles.title}>Workout</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter today's workout..."
          placeholderTextColor="#666"
          value={workout}
          onChangeText={setWorkout}
          multiline
        />
      </View>

      {/* Diet */}
      <View style={styles.card}>
        <Text style={styles.title}>Diet</Text>
        <TextInput
          style={styles.input}
          placeholder="What did you eat today?"
          placeholderTextColor="#666"
          value={diet}
          onChangeText={setDiet}
          multiline
        />
      </View>

      {/* Sleep */}
      <View style={styles.card}>
        <Text style={styles.title}>Sleep</Text>
        <TextInput
          style={styles.input}
          placeholder="How many hours did you sleep?"
          placeholderTextColor="#666"
          value={sleep}
          onChangeText={setSleep}
          keyboardType="numeric"
        />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Running</Text>
        <TextInput
          style={styles.input}
          placeholder="How much you have ran ?"
          placeholderTextColor="#666"
          value={sleep}
          onChangeText={setRunning}
          keyboardType="numeric"
        />
      </View>

      {/* Photo */}
      <View style={styles.card}>
        <Text style={styles.title}>Progress Photo</Text>
        <Button title="Take Photo" onPress={takePhoto} color="#1DB954" />
        {photo && <Image source={{ uri: photo }} style={styles.image} />}
      </View>

      <Button title="Save Today's Entry" onPress={saveEntry} color="#1DB954" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#000", flexGrow: 1 },
  header: { fontSize: 26, fontWeight: "700", textAlign: "center", marginBottom: 4, color: "#fff" },
  subHeader: { fontSize: 14, textAlign: "center", marginBottom: 20, color: "#aaa" },
  card: { backgroundColor: "#111", padding: 16, marginBottom: 16, borderRadius: 14 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 8, color: "#fff" },
  input: { borderWidth: 1, borderColor: "#333", borderRadius: 8, padding: 10, color: "#fff", backgroundColor: "#222", minHeight: 60 },
  image: { width: "100%", height: 200, borderRadius: 10, marginTop: 10 },
});

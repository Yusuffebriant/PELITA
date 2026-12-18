import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  const [hitung, setHitung] = useState(0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.judul}>Halo, PELITA 👋</Text>
        <Text style={styles.subjudul}>
          Aplikasi sudah berjalan di Expo Go.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardJudul}>Tes Interaksi</Text>
        <Text style={styles.cardTeks}>Tombol ditekan: {hitung} kali</Text>
        <Pressable
          style={styles.tombol}
          onPress={() => setHitung(hitung + 1)}
        >
          <Text style={styles.tombolTeks}>Tekan Saya</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardJudul}>Navigasi</Text>
        <Text style={styles.cardTeks}>Pindah ke halaman lain.</Text>
        <Link href="/explore" asChild>
          <Pressable style={styles.tombolOutline}>
            <Text style={styles.tombolOutlineTeks}>Buka Explore</Text>
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  hero: {
    backgroundColor: "#1d4ed8",
    borderRadius: 16,
    padding: 24,
  },
  judul: { color: "#ffffff", fontSize: 26, fontWeight: "800" },
  subjudul: { color: "#dbeafe", fontSize: 14, marginTop: 6 },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardJudul: { fontSize: 18, fontWeight: "700", color: "#0f172a" },
  cardTeks: { fontSize: 14, color: "#475569", marginTop: 6, marginBottom: 14 },
  tombol: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  tombolTeks: { color: "#ffffff", fontWeight: "700" },
  tombolOutline: {
    backgroundColor: "#ffffff",
    borderWidth: 1.5,
    borderColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  tombolOutlineTeks: { color: "#2563eb", fontWeight: "700" },
});
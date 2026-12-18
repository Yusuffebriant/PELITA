import { FlatList, StyleSheet, Text, View } from "react-native";

const MENU = [
  { id: "1", judul: "Pengumuman", deskripsi: "Informasi terbaru" },
  { id: "2", judul: "Layanan", deskripsi: "Daftar layanan tersedia" },
  { id: "3", judul: "Profil", deskripsi: "Data akun pengguna" },
  { id: "4", judul: "Bantuan", deskripsi: "Pusat bantuan dan kontak" },
];

export default function Explore() {
  return (
    <FlatList
      data={MENU}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.judul}>{item.judul}</Text>
          <Text style={styles.deskripsi}>{item.deskripsi}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 12,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  item: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  judul: { fontSize: 16, fontWeight: "700", color: "#0f172a" },
  deskripsi: { fontSize: 13, color: "#64748b", marginTop: 4 },
});
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EMPLOYEES } from "../../data/employees";

export default function EmployeeDetailScreen() {
  const { id } = useLocalSearchParams();
  const employee = EMPLOYEES.find((e) => e.id === id);

  if (!employee) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>社員が見つかりませんでした</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "社員詳細",
          headerBackTitle: "社員一覧",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: "#F2F2F7" },
          headerTitleStyle: { color: "#000000" },
        }}
      />

      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{employee.name.charAt(0)}</Text>
        </View>
        <Text style={styles.name}>{employee.name}</Text>
        <Text style={styles.role}>{employee.role}</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>メールアドレス</Text>
          <Text style={styles.value}>{employee.email}</Text>
        </View>
        <View style={[styles.infoRow, styles.lastRow]}>
          <Text style={styles.label}>社員ID</Text>
          <Text style={styles.value}>{employee.id}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() =>
          Alert.alert("メールを送信しますか？", `${employee.email}`)
        }
        style={styles.sendButton}
      >
        <Ionicons
          name="mail-outline"
          size={20}
          color="white"
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>連絡する</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F2F2F7",
  },
  errorText: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 20,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 24,
    marginTop: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E1E1E6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#8E8E93",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: "#8E8E93",
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingLeft: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    paddingVertical: 16,
    paddingRight: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 16,
    color: "#000000",
  },
  value: {
    fontSize: 16,
    color: "#8E8E93",
  },
  sendButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#007AFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

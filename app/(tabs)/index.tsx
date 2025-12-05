import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EMPLOYEES } from "../../data/employees";

export default function Task1Screen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState("");

  const filterEmployee = useMemo(() => {
    return EMPLOYEES.filter((employee) => {
      return employee.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  return (
    <View style={styles.container}>
      <View style={styles.employeeList}>
        <View style={[styles.header, { paddingTop: insets.top }]}>
          <Text style={styles.headerText}>社員一覧</Text>
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={20}
              color="#8E8E93"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="名前や役職で検索"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#8E8E93"
              clearButtonMode="while-editing"
            />
          </View>
        </View>
        <FlatList
          data={filterEmployee}
          contentContainerStyle={styles.listContent}
          keyboardDismissMode="on-drag"
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.employeeItem}
              onPress={() => {
                router.push(`/employee/${item.id}`);
              }}
            >
              <View style={styles.employeeInfo}>
                <Text style={styles.employeeName}>{item.name}</Text>
                <Text style={styles.employeeRole}>{item.role}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#C7C7CC" />
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 50 }}>
              <Text style={{ color: "gray" }}>
                {`${searchQuery} に一致する社員はいません`}
              </Text>
            </View>
          }
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 Pony Inc.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7", // iOS system gray 6
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  headerText: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#000000",
    marginTop: 8,
    marginBottom: 12,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5E5EA",
    borderRadius: 10,
    paddingHorizontal: 8,
    height: 36,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: "#000000",
    height: "100%",
  },
  employeeList: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  employeeItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  employeeInfo: {
    flex: 1,
  },
  employeeName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 4,
  },
  employeeRole: {
    fontSize: 14,
    color: "#8E8E93",
  },
  footer: {
    padding: 16,
    alignItems: "center",
    backgroundColor: "#F2F2F7",
  },
  footerText: {
    fontSize: 12,
    color: "#8E8E93",
  },
});

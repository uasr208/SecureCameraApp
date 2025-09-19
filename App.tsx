import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { MainApp } from "./src/components/MainApp";
import { StorageService } from "./src/services/StorageService";

export default function App() {
  useEffect(() => {
    // Initialize storage service
    const initializeStorage = async () => {
      try {
        const storageService = StorageService.getInstance();
        await storageService.initialize();
        console.log("Storage service initialized");
      } catch (error) {
        console.error("Failed to initialize storage service:", error);
      }
    };

    initializeStorage();
  }, []);

  return (
    <View style={styles.container}>
      <MainApp />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
});

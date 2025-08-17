import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.main}>
      <View style={styles.cont1}>
        <View style={styles.flex}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput placeholder="Enter something" style={styles.input} />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Last Name:</Text>
          <TextInput placeholder="Enter something" style={styles.input} />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Section:</Text>
          <TextInput placeholder="Enter something" style={styles.input} />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.submit}>
            <Text style={styles.buttonText}>PRESENT</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancel}>
            <Text style={styles.buttonText}>ABSENT</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },

  cont1: {
    width: "80%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 5,
  },

  flex: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  label: {
    width: 80,
    paddingRight: 10,
    fontSize: 16,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "	 #000000",
    borderRadius: 5,
    padding: 10,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  submit: {
    backgroundColor: "#DB1020",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  cancel: {
    backgroundColor: "#FFD700",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

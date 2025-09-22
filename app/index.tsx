import { Link } from "expo-router";
import { Text, View } from "react-native";
import React from "react";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{color:"black"}}>This is our base screen</Text>
      <Link style={{color:"blue"}} href="/About">Click me</Link>
      <Text>To navigate to brand new page with another file we can </Text>
      <Link href="/NewFile">Click here</Link>
    </View>
  );
}

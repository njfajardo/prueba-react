import React from "react";
import { Pressable, Text } from "react-native";
import { tokens } from "../styles";

export default function Button({variant = "primary", children}) {
  return (
    <Pressable style={{ padding: 16, backgroundColor: variant === "primary" ? tokens.colors.primary : tokens.colors.white, borderRadius: 8, alignItems: "center", borderColor: tokens.colors.primary, borderWidth: 1 }}>
        <Text style={{ color: variant === "primary" ? tokens.colors.white : tokens.colors.primary, fontWeight: tokens.fontWeight.semibold }}>{children}</Text>
    </Pressable>
  );
}

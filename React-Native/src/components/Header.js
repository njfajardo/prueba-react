import React from "react";
import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { tokens } from "../shared/styles";

export default function Header() {
  return (
    <View style={{ backgroundColor: tokens.colors.primary, padding: tokens.space[16], flexDirection: "row", alignItems: "center", justifyContent: "space-between", position: "" }}>
      <Pressable>
        <MaterialIcons
          name="menu"
          size={24}
          color={tokens.colors.white}
        />
      </Pressable>
      <Text style={{ color: tokens.colors.white, fontSize: tokens.fontSize.h2, fontWeight: tokens.fontWeight.semibold }}>Mis movimientos</Text>
      <Pressable>
        <MaterialIcons
          name="notifications-none"
          size={24}
          color={tokens.colors.white}
        />
      </Pressable>
    </View>
  );
}

import React from "react";
import { Pressable, View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { tokens } from "../shared/styles";

export default function FooterNav() {
  return (
    <View style={{ borderTopWidth: 1, borderTopColor: tokens.colors.surface, flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingVertical: 12, backgroundColor: "white" }}>
      <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 16 }}>
        <Pressable>
          <MaterialIcons name="home" size={24} color={tokens.colors.primary} />
        </Pressable>
        <Text style={{ color: tokens.colors.primary, fontWeight: tokens.fontWeight.semibold }}>Inicio</Text>
      </View>
      <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 16 }}>
        <Pressable>
          <MaterialIcons name="list" size={24} color={tokens.colors.muted} />
        </Pressable>
        <Text style={{ color: tokens.colors.muted }}>Movimientos</Text>
      </View>
      <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 16 }}>
        <Pressable>
          <MaterialIcons name="credit-card" size={24} color={tokens.colors.muted} />
        </Pressable>
        <Text style={{ color: tokens.colors.muted }}>Tarjetas</Text>
      </View>
      <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 16 }}>
        <Pressable>
          <MaterialIcons name="person" size={24} color={tokens.colors.muted} />
        </Pressable>
        <Text style={{ color: tokens.colors.muted }}>Perfil</Text>
      </View>
    </View>
  );
}

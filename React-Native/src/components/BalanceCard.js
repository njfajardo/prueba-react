import React from "react";
import { useState } from "react";
import { getHoyOAyer, formatTime } from "../shared/utils/dateTime";
import { formatCurrency } from "../shared/utils/formatCurrency";
import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { tokens } from "../shared/styles";

export default function BalanceCard({lastUpdate, totalBalance}) {
  const [showBalance, setShowBalance] = useState(true);
  return (
    <View style={{ backgroundColor: tokens.colors.primary, paddingHorizontal: tokens.space[16], paddingVertical: tokens.space[24], borderRadius: tokens.radius[8], flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <View style={{ flexDirection: "column", gap: tokens.space[8] }}>
        <Text style={{ color: tokens.colors.white, fontSize: tokens.fontSize.body, fontWeight: tokens.fontWeight.semibold }}>Saldo disponible</Text>
        <Text style={{ color: tokens.colors.white, fontSize: tokens.fontSize.h1, fontWeight: tokens.fontWeight.semibold }}>{showBalance ? '$ '+formatCurrency(totalBalance) : "$ *********"}</Text>
        <Text style={{ color: tokens.colors.surface, fontSize: tokens.fontSize.small, fontWeight: tokens.fontWeight.regular }}>Última actualización: {getHoyOAyer(lastUpdate)} {formatTime(lastUpdate)}</Text>
      </View>
      <Pressable onPress={() => setShowBalance((prev) => !prev)} style={{ backgroundColor: tokens.colors.primary, padding: tokens.space[8], borderRadius: tokens.radius[8] }}>
        <MaterialIcons name={showBalance ? "visibility" : "visibility-off"} size={24} color={tokens.colors.white} />
      </Pressable>
    </View>
  );
}

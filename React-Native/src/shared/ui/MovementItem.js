import React from "react";
import { View, Text } from "react-native";
import { tokens } from "../styles";
import { formatDateShort, formatTime } from "../utils/dateTime";
import { formatCurrency } from "../utils/formatCurrency";
import { MaterialIcons } from "@expo/vector-icons";

export default function MovementItem({movement}) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, backgroundColor: tokens.colors.white, borderRadius: 8 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ backgroundColor: movement.type === 'income' ? tokens.colors.successBg : tokens.colors.dangerBg, padding: 8, borderRadius: 50 }}>
          <MaterialIcons name={movement.type === 'income' ? 'arrow-downward' : 'arrow-upward'} size={24} color={movement.type === 'income' ? tokens.colors.success : tokens.colors.danger} />
        </View>
        <View>
          <Text>{movement.title}</Text>
          <Text>{formatDateShort(movement.date)} - {formatTime(movement.date)}</Text>
        </View>
      </View>
      <Text style={{ color: movement.type === 'income' ? tokens.colors.success : tokens.colors.danger }}>{movement.type === 'income' ? '+' : '-'} ${formatCurrency(movement.amount)}</Text>
    </View>
  );
}

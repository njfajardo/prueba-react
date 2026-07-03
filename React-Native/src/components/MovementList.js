import React from "react";
import { Pressable, View, Text, FlatList } from "react-native";
import { tokens } from "../shared/styles";
import Button from "../shared/ui/Button";
import MovementItem from "../shared/ui/MovementItem";
import { gs } from "../shared/styles";
import BalanceCard from "./BalanceCard";

export default function MovementList({ movements }) {
  return (
    <View style={{ gap: tokens.space[16]}}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text>Movimientos recientes</Text>
        <Pressable>
          <Text style={{ color: tokens.colors.primary, fontWeight: tokens.fontWeight.semibold }}>Ver todos</Text>
        </Pressable>
      </View>
      {
        movements.map((movement) => (
          <MovementItem key={movement.id} movement={movement} />
        ))
      }
      <Button variant="secondary">Ver más movimientos</Button>
    </View>
  );
}

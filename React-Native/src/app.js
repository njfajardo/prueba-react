import React, { useState } from "react";
import { FlatList, View, Pressable, Text, ScrollView, StatusBar } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import MovementList from "./components/MovementList";
import FooterNav from "./components/FooterNav";

import { fakeData } from "./data/movements";
import { gs, tokens } from "./shared/styles";

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: tokens.colors.primary }} edges={["top"]}>
        <StatusBar
          backgroundColor="transparent"
          translucent
          barStyle="light-content"
        />
        <SafeAreaView style={gs.screen} edges={["bottom"]}>
          <Header />
            <ScrollView>
              <View style={[gs.content, { gap: tokens.space[16], padding: tokens.space[16] }]}>
                <BalanceCard
                  totalBalance={fakeData.totalBalance}
                  lastUpdate={fakeData.lastUpdate}

                />
                <MovementList movements={fakeData.movements} ></MovementList>
              </View>
            </ScrollView>
          <FooterNav />
        </SafeAreaView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;

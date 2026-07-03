import React, { useState } from "react";
import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import MovementList from "./components/MovementList";
import FooterNav from "./components/FooterNav";
import { fakeData } from "./data/movements";

export default function App() {


  return (
    <>
      <Header />
      <main className="u-pb-64">
        <BalanceCard totalBalance={fakeData.totalBalance} lastUpdate={fakeData.lastUpdate} />
        <MovementList movements={fakeData.movements} />
      </main>
      <FooterNav />
    </>
  );
}

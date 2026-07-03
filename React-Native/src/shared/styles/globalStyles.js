import { StyleSheet } from "react-native";

import { tokens } from "./tokens";

export const gs = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.colors.surface,
  },
  content: {
    flex: 1,
    backgroundColor: tokens.colors.surface,
  },
  listContent: {
    padding: tokens.space[16],
  },
  scrollContent: {
    padding: tokens.space[16],
    gap: tokens.space[16],
    paddingBottom: tokens.space[64],
  },
  textBase: {
    color: tokens.colors.ink,
    fontFamily: tokens.fontFamily.base,
    fontSize: tokens.fontSize.body,
    fontWeight: tokens.fontWeight.regular,
  },
  h1: {
    color: tokens.colors.ink,
    fontFamily: tokens.fontFamily.base,
    fontSize: tokens.fontSize.h1,
    fontWeight: tokens.fontWeight.semibold,
  },
  h2: {
    color: tokens.colors.ink,
    fontFamily: tokens.fontFamily.base,
    fontSize: tokens.fontSize.h2,
    fontWeight: tokens.fontWeight.semibold,
  },
  smallText: {
    color: tokens.colors.muted,
    fontFamily: tokens.fontFamily.base,
    fontSize: tokens.fontSize.small,
    fontWeight: tokens.fontWeight.regular,
  },
  textMuted: {
    color: tokens.colors.muted,
  },

  flex: {
    display: "flex",
  },
  flexCol: {
    flexDirection: "column",
  },
  row: {
    flexDirection: "row",
  },
  justifyBetween: {
    justifyContent: "space-between",
  },
  justifyAround: {
    justifyContent: "space-around",
  },
  itemsCenter: {
    alignItems: "center",
  },

  gap8: {
    gap: tokens.space[8],
  },
  gap12: {
    gap: tokens.space[12],
  },
  gap16: {
    gap: tokens.space[16],
  },

  p16: {
    padding: tokens.space[16],
  },
  px16: {
    paddingHorizontal: tokens.space[16],
  },
  pb64: {
    paddingBottom: tokens.space[64],
  },
  pt64: {
    paddingTop: tokens.space[64],
  },

  mb20: {
    marginBottom: tokens.space[20],
  },
});

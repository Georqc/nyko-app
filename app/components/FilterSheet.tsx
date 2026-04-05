import React, { forwardRef, useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { mockPref } from "@/data/mockPref";
import { Colors } from "@/constants";
import ArrowRightIcon from "@/assets/arrow-right-short-icon.svg";

const FilterSheet = forwardRef<BottomSheet>((props, ref) => {
  const snapPoints = useMemo(() => ["50%"], []);

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose={true}
      backgroundStyle={{
        backgroundColor: Colors.filterBackground,
      }}
      handleIndicatorStyle={{ backgroundColor: Colors.filterIcon }}
    >
      <BottomSheetView style={styles.contentContainer}>
        <Text style={styles.prefHeader}>Preferences</Text>

        {mockPref.map((option, index) => (
          <View key={option.id}>
            <View style={styles.preferences}>
              <View style={styles.prefContainer}>
                <Text style={styles.prefText}>{option.title}</Text>
                <Text style={styles.prefPicked}>
                  {option.options.slice(0, 3).join(" • ")}
                </Text>
              </View>
              <ArrowRightIcon
                width={20}
                height={20}
                color={Colors.filterIcon}
              />
            </View>
            {index !== mockPref.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </BottomSheetView>
    </BottomSheet>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "flex-start",
    gap: 20,
  },
  prefHeader: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: "600",
  },
  preferences: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingBottom: 10,
  },
  prefContainer: {
    gap: 5,
  },
  prefText: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: "600",
  },
  prefPicked: {
    color: Colors.textTertiary,
    fontSize: 15,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
});

export default FilterSheet;

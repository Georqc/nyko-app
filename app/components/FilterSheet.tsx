import React, { useState, useRef, forwardRef, useMemo } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import BottomSheet, {
  BottomSheetScrollView,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

import { mockPref } from "@/data/mockPref";
import { Colors } from "@/constants";
import ArrowRightIcon from "@/assets/arrow-right-short-icon.svg";

interface FilterSheetProps {
  selectedFilters: Record<number, string[]>;
  onFilterChange: (filters: Record<number, string[]>) => void;
}

const FilterSheet = forwardRef<BottomSheet, FilterSheetProps>((props, ref) => {
  const { selectedFilters, onFilterChange } = props;
  const [view, setView] = useState<"list" | "detail">("list");

  const [selectedOptions, setSelectedOption] = useState<
    (typeof mockPref)[0] | null
  >(null);

  const snapPoints = useMemo(() => ["50%"], []);

  return (
    <>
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
        <BottomSheetScrollView
          style={styles.contentContainer}
          contentContainerStyle={{ alignItems: "stretch", gap: 30 }}
        >
          {view === "list" ? (
            <>
              <Text style={styles.prefHeader}>Preferences</Text>
              {mockPref.map((option, index) => (
                <Pressable
                  key={option.id}
                  onPress={() => {
                    setSelectedOption(option);
                    setView("detail");
                  }}
                >
                  <View>
                    <View style={styles.preferences}>
                      <View style={styles.prefContainer}>
                        <Text style={styles.prefText}>{option.title}</Text>
                        {selectedFilters[option.id]?.length > 0 && (
                          <Text style={styles.prefPicked}>
                            {selectedFilters[option.id]
                              ?.slice(0, 2)
                              .join(" • ")}
                            {selectedFilters[option.id]?.length > 2 && "..."}
                          </Text>
                        )}
                      </View>
                      <ArrowRightIcon
                        width={20}
                        height={20}
                        color={Colors.filterIcon}
                      />
                    </View>
                    {index !== mockPref.length - 1 && (
                      <View style={styles.divider} />
                    )}
                  </View>
                </Pressable>
              ))}
            </>
          ) : (
            <>
              <View style={styles.overallInfo}>
                <Pressable onPress={() => setView("list")}>
                  <Text style={styles.backBtn}>←</Text>
                </Pressable>
                <Text style={styles.prefHeader}>Preferences</Text>
                <Text style={styles.prefOption}>{selectedOptions?.title}</Text>
              </View>

              <BottomSheetScrollView contentContainerStyle={{ gap: 20 }}>
                {selectedOptions?.options.map((item, index) => {
                  const selected = selectedFilters[selectedOptions.id] ?? [];
                  return (
                    <Pressable
                      key={item}
                      onPress={() => {
                        const isSelected = selected.includes(item);
                        const updated = isSelected
                          ? selected.filter((v) => v !== item)
                          : [...selected, item];
                        onFilterChange({
                          ...selectedFilters,
                          [selectedOptions.id]: updated,
                        });
                      }}
                    >
                      <View>
                        <View style={styles.detailedOptions}>
                          <Text style={styles.prefText}>{item}</Text>
                          <View
                            style={[
                              styles.checkbox,
                              selected.includes(item) &&
                                styles.checkboxSelected,
                            ]}
                          >
                            {selected.includes(item) && (
                              <Text style={styles.checkmark}>✓</Text>
                            )}
                          </View>
                        </View>
                        {index !== selectedOptions.options.length - 1 && (
                          <View style={styles.divider} />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </BottomSheetScrollView>
            </>
          )}
        </BottomSheetScrollView>
      </BottomSheet>
    </>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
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
  overallInfo: {
    gap: 10,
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
  prefOption: {
    color: Colors.textSecondary,
    fontWeight: "600",
    fontSize: 15,
  },
  backBtn: {
    color: Colors.filterIcon,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    width: "100%",
  },
  detailedOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxSelected: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryLight,
  },
  checkmark: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
});

export default FilterSheet;

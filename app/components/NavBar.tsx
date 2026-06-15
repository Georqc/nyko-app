import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { navItems } from "@/data/navItems";
import { Colors, Spacing } from "@/constants";

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  const { bottom } = useSafeAreaInsets();

  return (
    <View style={[styles.navContainer, { paddingBottom: bottom || 20 }]}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.route;
        return (
          <TouchableOpacity
            key={item.key}
            onPress={() => router.replace(`/(tabs)/${item.route}`)}
          >
            <View style={[styles.navTabs, { opacity: isActive ? 1 : 0.6 }]}>
              <Icon width={25} height={20} color={Colors.iconPrimary} />
              <Text style={styles.navLabel}>{item.label}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    position: "absolute",
    left: Spacing.screenPadding,
    right: Spacing.screenPadding,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.surface,
  },
  navTabs: {
    width: 75,
    alignItems: "center",
    gap: 5,
  },
  navLabel: {
    color: Colors.textPrimary,
    fontSize: 13,
    marginTop: 2,
  },
});

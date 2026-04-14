import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing } from "@/constants";

export default function Applications() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LinearGradient
        colors={Colors.appBackgroundGradient}
        locations={[0, 0.58, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.95, y: 1 }}
        style={styles.container}
      >
        <View style={styles.middleContent}>
          <View style={styles.emptyJob}>
            <Text style={styles.noJobs}>You&apos;re all caught up!</Text>
            <Text style={styles.noJobDescription}>
              You&apos;re applied to all available jobs.
            </Text>
          </View>
        </View>
      </LinearGradient>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  middleContent: {
    flex: 1,
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
  },
  emptyJob: {
    gap: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  noJobs: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: "600",
  },
  noJobDescription: {
    color: Colors.textTertiary,
    fontSize: 15,
    fontWeight: 500,
  },
});

import ExploreIcon from "@/assets/explore-icon-nav.svg";
import ApplicationsIcon from "@/assets/applications-icon-nav.svg";
import AnalyticsIcon from "@/assets/analytics-icon-nav.svg";
import ProfileIcon from "@/assets/profile-icon-nav.svg";
import { ComponentType } from "react";
import { SvgProps } from "react-native-svg";

export const navItems: {
  key: string;
  label: string;
  icon: ComponentType<SvgProps>;
  route: string;
}[] = [
  { key: "explore", label: "Explore", icon: ExploreIcon, route: "/explore" },
  {
    key: "applications",
    label: "Applications",
    icon: ApplicationsIcon,
    route: "/applications",
  },
  {
    key: "analytics",
    label: "Analytics",
    icon: AnalyticsIcon,
    route: "/analytics",
  },
  { key: "profile", label: "Profile", icon: ProfileIcon, route: "/profile" },
];

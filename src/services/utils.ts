import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function statusBarHeightFn() {
  const insets = useSafeAreaInsets();
  const statusBarHeight = insets.top;

  return statusBarHeight;
  // Use statusBarHeight in your styles or logic
}
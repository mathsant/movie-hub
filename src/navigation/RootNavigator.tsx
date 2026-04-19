import AppNavigator from "./AppNavigator";
import AuthNavigator from "./AuthNavigator";

export default function RootNavigator() {
  const isAuthenticated = false; // to-do: alterar depois
  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
}

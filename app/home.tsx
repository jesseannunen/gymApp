import { View, Text, Button } from "react-native";
import { logout } from "../src/services/authService";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View>
      <Text>Tervetuloa appiin 💪</Text>
      <Button title="Log out" onPress={handleLogout} />
      <Button
  title="Exercises"
  onPress={() => router.push("/exercises")}
/>
    </View>
  );
}
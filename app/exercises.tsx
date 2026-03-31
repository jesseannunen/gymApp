import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { getExercises } from "../src/services/exerciseService";

// 🔥 määritellään tyyppi
type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  equipment?: string;
};

export default function Exercises() {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    const data = await getExercises();
    setExercises(data);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 15,
              borderWidth: 1,
              marginBottom: 10,
            }}
          >
            <Text>{item.name}</Text>
            <Text>{item.muscleGroup}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
import { View, Text, Button, TextInput } from "react-native";
import { useEffect, useState } from "react";

// 🔥 tyyppi exerciseille
type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
};

export default function Workout() {
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([]);
  const [notes, setNotes] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval: any;

    if (startTime) {
      interval = setInterval(() => {
        setTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [startTime]);

  const startWorkout = () => {
    setStartTime(Date.now());
  };

  const addExercise = (exercise: Exercise) => {
    setSelectedExercises((prev) => [...prev, exercise]);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>Workout</Text>

      {/* ⏱️ Timer */}
      <Text style={{ marginBottom: 10 }}>Time: {time}s</Text>

      <Button title="Start Workout" onPress={startWorkout} />

      {/* 📝 Notes */}
      <TextInput
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        style={{
          borderWidth: 1,
          marginTop: 15,
          marginBottom: 15,
          padding: 10,
        }}
      />

      {/* 🏋️ Selected exercises */}
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Exercises:</Text>

      {selectedExercises.length === 0 ? (
        <Text>No exercises added yet</Text>
      ) : (
        selectedExercises.map((ex) => (
          <View
            key={ex.id}
            style={{
              padding: 10,
              borderWidth: 1,
              marginBottom: 10,
            }}
          >
            <Text>{ex.name}</Text>
            <Text>{ex.muscleGroup}</Text>
          </View>
        ))
      )}
    </View>
  );
}
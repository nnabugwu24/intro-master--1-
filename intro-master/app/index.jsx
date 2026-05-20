import { View, TextInput, Pressable, Text } from "react-native";
import { useState } from "react"; 

const Index = () => {
  const [taskList, setTaskList] = useState([]);
  const [inputValue, setInputValue] = useState("");

  return (
    <View
      style={{
        flex: 1,
        padding: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
      }}
    >
      <Text style={{ fontSize: 30, fontWeight: 700 }}>To do app</Text>
      <View
        style={{
          height: 50,
          width: "100%",
          maxWidth: 500,
          borderWidth: 1,
          borderRadius: 5,
          borderColor: "#000",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
        }}
      >
        <TextInput
          style={{
            flex: 1,
            height: "100%",
            borderWidth: 0,
            outlineWidth: 0,
            padding: 10,
          }}
          value={inputValue}
          onChangeText={setInputValue}
        />
        <Pressable
          style={{
            width: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "green",
            height: "100%",
          }}
          onPress={() => {
            setTaskList((prev) => [...prev, inputValue]);
            setInputValue("");
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>
            Enter 
          </Text>
        </Pressable>
      </View>
      <View
        style={{
          borderWidth: 1,
          width: "100%",
          maxWidth: 500,
          padding: 10,
          height: "auto",
        }}
      >
        {taskList.map((task, i) => {
          return (
            <Text style={{ color: "red" }} key={i}>
              {task}
            </Text>
          );
        })}
      </View>
    </View>
  );
};

export default Index;

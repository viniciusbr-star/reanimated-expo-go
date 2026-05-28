import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  titulo: string;
  onDelete: () => void;
}

export default function TarefaItem({ titulo, onDelete }: Props) {
  // 1. Definimos o que aparece "atrás" do item ao deslizar para a ESQUERDA
  // O componente chama a função automaticamente quando o usuário arrasta para a esquerda
  const RenderRightActions = () => {
    return (
      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Ionicons name="trash-outline" size={24} color="white" />
        <Text style={styles.deleteText}>Excluir</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Swipeable
      renderRightActions={RenderRightActions}
      friction={2} // Resistência ao deslizar
      enableTrackpadTwoFingerGesture // Suporte extra para simuladores/tablets
    >
      <View style={styles.container}>
        <Text style={styles.itemText}>{titulo}</Text>
        <Ionicons name="reorder-two-outline" size={20} color="#ccc" />
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        padding: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    itemText: {
        fontSize: 16,
        color: "#333",
    },
    deleteButton: {
        backgroundColor: "#ff3b30",
        justifyContent: "center",
        alignItems: "center",
        width: 100,
        flexDirection: "row",
    },
    deleteText: {
        color: "white",
        fontWeight: "bold",
        marginLeft: 5,
    }
});

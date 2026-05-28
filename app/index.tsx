import { Text, View, StyleSheet, FlatList } from "react-native";
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import TarefaItem from './components/TarefaItem';

export default function App () {
  const [tarefas, setTarefas] = useState([
    { id: '1', nome: 'Comprar Ingredientes para o jantar'},
    { id: '2', nome: 'Finalizar curso de Gestos'},
    { id: '3', nome: 'Lavar o carro'},  
  ]);

  const excluirTarefa = (id: string) => {
    //S: Pensamento Analítico - Usamos filter para criar uma Nova lista sem o ID excluído
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Tarefas</Text>
        <Text style={styles.subtitle}>Arraste para o lado para excluir</Text>
      </View>

      <FlatList 
        data={tarefas}
        keyExtractor={item => item.id}
        renderItem={ ({ item }) => (
          <TarefaItem
            titulo={item.nome}
            onDelete={ () => excluirTarefa(item.id)}
          />
        )}
        // FeedBack visual caso a lista esteja vazia
        ListEmptyComponent={<Text style={styles.empty}>Tudo Limpo por aqui! ✨</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f4f9'
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: '#ddd'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    marginTop: 50, 
    color: '#aaa',
    fontSize: 16,
  }
});

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const actions = [
  { id: '1', name: 'PETR4', price: 32.50 },
  { id: '2', name: 'VALE3', price: 68.20 },
  { id: '3', name: 'ITUB4', price: 28.10 },
];

export default function ListaAcoes() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Ações</Text>
      <FlatList
        data={actions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <Text>Preço: R$ {item.price.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ccc' },
});

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const portfolio = [
  { id: '1', name: 'PETR4', price: 32.50, quantity: 10 },
  { id: '2', name: 'VALE3', price: 68.20, quantity: 5 },
  { id: '3', name: 'ITUB4', price: 28.10, quantity: 20 },
];

export default function Portfolio() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meu Portfólio</Text>
      <FlatList
        data={portfolio}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <Text>Preço: R$ {item.price.toFixed(2)}</Text>
            <Text>Quantidade: {item.quantity}</Text>
            <Text>Total: R$ {(item.price * item.quantity).toFixed(2)}</Text>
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

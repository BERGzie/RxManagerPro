import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';



export default function Menu({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Menu</Text>

      <Button title="What's New" onPress={() => navigation.navigate('WhatsNew')} />
      <Button title="Stock Adjustments" onPress={() => navigation.navigate('Adjustment')} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#EBF5FF' },
  title: { fontSize: 24, fontWeight: 'bold' }
});

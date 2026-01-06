import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HelloWave() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Olá</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 8 },
  text: { fontSize: 16 }
});
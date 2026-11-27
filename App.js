import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native';
import React from 'react';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/images (2).jpg')} style={styles.photo} />
      <Text style={styles.name}>Jirawat Niymopong</Text>
      <Text style={styles.info}>Pluem · ปวช.2 · Information Technology</Text>




      <Text style={styles.hobby}>♥ RoV</Text>
      <Text style={styles.hobby}>♥ Coding</Text>
      <Text style={styles.hobby}>♥ Gaming</Text>


      
      <Button title="Hello" onPress={() => Alert.alert('สวัสดีครับ ยินดีต้อนรับ')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff8e7',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  info: {
    fontSize: 16,
    color: '#4b5563',
  },
  hobby: {
    fontSize: 15,
    color: '#374151',
  },
});
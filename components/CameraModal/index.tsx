import { CameraView } from 'expo-camera';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CameraModalProps {
  // CORREÇÃO: RefObject<CameraView | null> permite a compatibilidade entre os arquivos
  cameraRef: React.RefObject<CameraView | null>;
  onTakePicture: () => void;
}

export function CameraModal({ cameraRef, onTakePicture }: CameraModalProps) {
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} />

      <View style={styles.overlay} pointerEvents="box-none">
        <View style={styles.btnArea}>
          <TouchableOpacity style={styles.btn} onPress={onTakePicture}>
            <Text style={styles.txt}>CAPTURAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: StyleSheet.absoluteFillObject,
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end' },
  btnArea: { justifyContent: 'center', alignItems: 'center', marginBottom: 40 },
  btn: { backgroundColor: '#005bb7', padding: 20, borderRadius: 10 },
  txt: { color: '#fff', fontWeight: 'bold' }
});
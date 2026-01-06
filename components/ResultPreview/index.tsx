import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ResultProps {
  fotoUri: string;
  dados: any;
  loading: boolean;
  defaultFileName?: string;
  onSend?: (fileName?: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResultPreview({ fotoUri, dados, loading, defaultFileName, onSend, onConfirm, onCancel }: ResultProps) {
  const [nomeArquivo, setNomeArquivo] = useState<string>(defaultFileName ?? '');

  useEffect(() => {
    if (defaultFileName) setNomeArquivo(defaultFileName);
  }, [defaultFileName]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Pré-visualização</Text>

      <Image source={{ uri: fotoUri }} style={styles.image} />

      <TextInput
        style={styles.input}
        value={nomeArquivo}
        onChangeText={setNomeArquivo}
        placeholder="Nome do arquivo (ex: comprovante_123.jpg)"
        autoCapitalize="none"
      />

      <TouchableOpacity style={[styles.btnSend, { opacity: loading ? 0.7 : 1 }]} disabled={loading} onPress={() => onSend && onSend(nomeArquivo)}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>ENVIAR</Text>}
      </TouchableOpacity>

      <View style={styles.rowButtons}>
        <TouchableOpacity style={styles.btnSecondary} onPress={onCancel}>
          <Text style={styles.btnText}>CANCELAR</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnVoltar} onPress={onConfirm}>
          <Text style={styles.btnText}>VOLTAR AO INÍCIO</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Resposta do servidor</Text>
        <Text style={styles.jsonText}>{dados ? JSON.stringify(dados, null, 2) : "Aguardando resposta..."}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  header: { fontSize: 20, marginBottom: 12, fontWeight: 'bold' },
  subHeader: { fontWeight: 'bold', marginBottom: 6, color: '#fff' },
  image: { width: 240, height: 320, borderRadius: 6, marginBottom: 12 },
  input: { width: '100%', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 12 },
  card: { width: '100%', backgroundColor: '#333', padding: 15, borderRadius: 8, marginTop: 16 },
  jsonText: { color: '#00ff00', fontFamily: 'monospace', fontSize: 12 },
  rowButtons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 12 },
  btnSend: { backgroundColor: '#16a34a', width: '100%', padding: 14, borderRadius: 8, alignItems: 'center' },
  btnVoltar: { backgroundColor: '#005bb7', padding: 12, borderRadius: 8, alignItems: 'center', flex: 1, marginLeft: 8 },
  btnSecondary: { backgroundColor: '#999', padding: 12, borderRadius: 8, alignItems: 'center', flex: 1, marginRight: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});
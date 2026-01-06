import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { CameraModal } from '../components/CameraModal';
import { Home } from '../components/Home';
import { ResultPreview } from '../components/ResultPreview';

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  const [etapa, setEtapa] = useState<'home' | 'camera' | 'resultado'>('home');
  const [foto, setFoto] = useState<any>(null);
  const [dados, setDados] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [nomeArquivoDefault, setNomeArquivoDefault] = useState<string>(`comprovante_${Date.now()}.jpg`);

  const cameraRef = useRef<CameraView>(null);

  if (!permission) return <View style={styles.container} />;

  const tirarFoto = async () => {
    if (cameraRef.current) {
      try {
        const data = await cameraRef.current.takePictureAsync({
          quality: 0.5,
          base64: true,
        });
        setFoto(data);
        setNomeArquivoDefault(`comprovante_${Date.now()}.jpg`);
        setEtapa('resultado');
      } catch (error) {
        Alert.alert("Erro", "Falha ao capturar a foto.");
      }
    }
  };

  const handleSend = (fileName?: string) => {
    if (!foto?.base64) {
      Alert.alert('Nenhuma foto', 'Por favor, capture uma foto antes de enviar.');
      return;
    }
    enviarParaBackend(foto.base64, fileName);
  };

  const enviarParaBackend = async (base64Data?: string, fileName?: string) => {
    if (!base64Data) return;
    setLoading(true);

    try {
      const finalFileName = fileName ?? `comprovante_${Date.now()}.jpg`;
      const corpoDaRequisicao = {
        nomeArquivo: finalFileName,
        imgJpgBase64: base64Data,
      };

      const response = await fetch('http://201.77.115.146:11000/api/v1/app-mobile/novo-comprovante', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corpoDaRequisicao),
      });

      const text = await response.text();
      let parsed: any = null;
      try { parsed = text ? JSON.parse(text) : null; } catch (e) { parsed = { raw: text }; }

      setDados({ status: response.status, ok: response.ok, body: parsed });

      if (!response.ok) {
        const msg = parsed?.mensagem ?? parsed?.raw ?? `Status ${response.status}`;
        Alert.alert('Erro do servidor', String(msg));
      }

    } catch (error) {
      console.error(error);
      Alert.alert("Erro de Conexão", "Não foi possível alcançar o servidor do Ricardo.");
      setDados({ erro: "Falha de rede" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {etapa === 'home' && (
        <Home onStart={() => permission.granted ? setEtapa('camera') : requestPermission()} />
      )}

      {etapa === 'camera' && (
        <CameraModal cameraRef={cameraRef} onTakePicture={tirarFoto} />
      )}

      {etapa === 'resultado' && (
        <ResultPreview 
          fotoUri={foto?.uri} 
          dados={dados} 
          loading={loading}
          defaultFileName={nomeArquivoDefault}
          onSend={handleSend}
          onConfirm={() => setEtapa('home')}
          onCancel={() => setEtapa('camera')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});

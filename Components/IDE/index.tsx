import React from 'react';
import { TextInput } from 'react-native';

const IDE: React.FC<{ codigo: string; setCodigo: (texto: string) => void }> = ({ codigo, setCodigo }) => {
  return (
    <TextInput
      value={codigo}
      onChangeText={setCodigo}
      multiline
      scrollEnabled
      style={{ minHeight: 200 , width:'100%'}}
    />
  );
};

export default IDE;
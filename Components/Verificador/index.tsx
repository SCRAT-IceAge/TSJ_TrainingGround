import React from 'react';
import { View, Text } from 'react-native';

const etiqueta = '<Text>¡Hola Mundo!</Text>';

const Verificador: React.FC<{ codigo: string }> = ({ codigo }) => {

  const verificaciones = [
    { regex: /¡Hola Mundo!/,                        label: 'Escribí "¡Hola Mundo!"' },
    { regex: /<Text>¡Hola Mundo!<\/Text>/,          label: "Envuelve '¡Hola Mundo!' en <Text>*</Text>. EJ: <Text>¡Hola Mundo!</Text>" },
    { regex: /import.*Text/,                        label: "antes de <Text>, usa import {Text} from 'react-native'" },
    { regex: /<View>[\s\S]*<Text>[\s\S]*<\/View>/,  label: '<View> envuelve a <Text>' },
    { regex: /import.*View/,                        label: "import {View} from 'react-native'" },
    { regex: /const Verificador:\s*React\.FC/,      label: 'React.FC llamado Verificador' },
    { regex: /export default Verificador/,          label: 'export default Verificador' },
  ];

  return (
    <View>
      {verificaciones.map((v, i) => (
        <Text key={i}>
          {v.regex.test(codigo) ? '✅' : '❌'} {v.label}
        </Text>
      ))}
    </View>
  );
};

export default Verificador;
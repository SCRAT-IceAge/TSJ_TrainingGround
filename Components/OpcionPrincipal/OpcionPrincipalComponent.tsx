import React from 'react';
import { Text, Pressable } from 'react-native';
import styles from './OpcionPrincipalStyles';
import { OpcionPrincipalProps } from './OpcionPrincipalProps';

const OpcionPrincipalComponent: React.FC<OpcionPrincipalProps> = ({ nombreOpcion }) => {
  return (
    <Pressable style={styles.opcion}
      onPress={() => console.log('press corto')}
      onLongPress={() => console.log('press largo')}>
      <Text style={styles.textoBoton}>{nombreOpcion}</Text>
    </Pressable>
  );
};

export default OpcionPrincipalComponent;
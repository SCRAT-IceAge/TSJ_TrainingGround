import React from 'react'
import { Pressable, Text } from 'react-native'
import { styles } from './Styles'
import { ButtonProps } from './Types'

export function Button({ label, onPress }: ButtonProps) {
  return (
    <Pressable style={styles.boton} onPress={onPress}>
      <Text style={styles.texto}>{label}</Text>
    </Pressable>
  )
}

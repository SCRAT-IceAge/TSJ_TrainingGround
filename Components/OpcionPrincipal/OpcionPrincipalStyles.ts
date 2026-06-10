import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
	opcion: {
    height: 48,
    backgroundColor: '#a1adb7',
    borderColor: '#93989d',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    padding: 10,
    borderRadius: 1,
    elevation: 4,           // sombra Android
    shadowColor: '#000',    // sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  textoBoton: {
    textAlign: 'center',
  }
})

export default styles
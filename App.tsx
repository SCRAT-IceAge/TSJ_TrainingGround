import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Archivo from './Components/snackExpo/components/Archivo';

let verificador: string = "falso";

// 1. Convertimos la función del componente a String puro de texto
const codigoComoTexto = Archivo.toString();

// 2. Ahora que es texto real, la RegEx busca "View" o "Text" sin problemas
if (/View/.test(codigoComoTexto)) {
  verificador = "verdadero";
}

// Tiralo en la consola para comprobar que da TRUE
console.log("¿La RegEx encontró View?:", /View/.test(codigoComoTexto));

const App: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>OK</Text>
      <Archivo />
      <Text>¿Contiene un View?: {verificador}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;

/*
import { Text, View } from 'react-native';
import Prueba from './components/Archivo'
import {datosDeArchivo} from './datos';



let verificador: string = "falso";


if (/Mun/.test(datosDeArchivo.mensaje)) {
  verificador="verdadero"
}

const App: React.FC = () => {
  return (
    <View>
      <Text>OK</Text>
      <Prueba/>
      <Text>{verificador}</Text>
    </View>
  );
};

export default App;
*/



 //////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////

/*
Esta va a ser el inicio de mi App
1)App en si
2)Zona de práctica
*/


//inicio App
//zona Experimento
/*
import { Text, View } from 'react-native'


export const App: React.FC = () => {
  return (
    <View>
      <Text>Hola Mundo!!!!</Text>
    </View>
  )
}



export default App
*/


//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////



/*
import React, { useState } from 'react';
import { View } from 'react-native';
import Titulo from './Components/IDE/index';
import IDE from './Components/IDE/index';
import Verificador from './Components/Verificador/index';

const App: React.FC = () => {
  const [codigo, setCodigo] = useState('');
  return (
    <View style={{ flex: 1 }}>
      <Titulo />
      <IDE codigo={codigo} setCodigo={setCodigo} />
      <Verificador codigo={codigo} />
    </View>
  );
};

export default App;
*/



//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////



/*
import React from 'react';
import { View, Text } from 'react-native';

export default function App(): React.JSX.Element {
  return (
    <View>
      <Text>¡Hola Mundo!</Text>
    </View>
  );
}
*/




//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////


/*Necesito app con 2 secciones flex
import React from 'react';
import {Text, View, StyleSheet} from 'react-native';
import OpcionPrincipalComponent from './Components/OpcionPrincipal/OpcionPrincipalComponent'


const App: React.FC = () => {
  return (
    <View style={styles.fondo}>
      <View style={styles.barraHerramientas}>
        <OpcionPrincipalComponent nombreOpcion={"Elemento\nFuncional"}></OpcionPrincipalComponent>
      </View>
      <View style={styles.escritorio}>
        <Text style={{ color: 'white' }}>ESCRITORIO</Text>
        <View style={styles.exterior}>
          <View style={styles.interior} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
   fondo: { flex: 1, flexDirection: 'row' },
  barraHerramientas: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    backgroundColor: '#93989d',
    borderWidth: 2,
    borderColor: 'blue',
  },
  escritorio: {
    flex: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    borderWidth: 2,
    borderColor: 'blue',
  },
  exterior: {
    width: 200,
    height: 100,
    backgroundColor: '#00BFFF',    // celeste
    justifyContent: 'center',       // centra el hijo verticalmente
    alignItems: 'center',           // centra el hijo horizontalmente
  },
  interior: {
    width: 120,
    height: 60,
    backgroundColor: '#FF2600',    // rojo
  },
})

export default App;



1)    Text
1.1)  Import
2)    View
2.2)  Import
3)    FC
4)    Styles
4.1)  Import
*/
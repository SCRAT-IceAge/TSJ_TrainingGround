import { View, StyleSheet } from 'react-native';


const Presentacion: React.FC = () => {
	return (
		<View style={styles.container}></View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#ffffff',
	},
})

export default Presentacion;
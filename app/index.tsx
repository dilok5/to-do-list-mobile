import { Stack } from "expo-router";
import { useState } from "react";
import { 
    Text, 
    View, 
    TextInput, 
    StyleSheet, 
    TouchableOpacity, 
    Alert, 
    ScrollView 
} from "react-native";


export default function Home(){
    const [text, setText] = useState('')
    const [list, setList] = useState([])

    const handleAddToList = () => {
        if(text.length == 0){
            Alert.alert('Campo de texto vazio')
            return
        }

        setList([...list, text])
        setText('')
    }

    return(
        <View style={styles.styleContainer}>
            <Stack.Screen
                options={{
                    title: 'Home'
                }}
            />
            <Text></Text>
            <TextInput
                style={styles.styleTextInput}
                onChangeText={setText}
                value={text}
            />
            <ScrollView 
                style={{
                    width: '90%'
                }}
                contentContainerStyle={{
                    paddingBottom: 85
                }}
            >
                {
                    list.map((item, index) => {
                        return (
                            <View 
                                key={item + index}
                                style={styles.contentViewItem}
                            >
                                <Text>{item}</Text>
                            </View>
                        )
                    })
                }
            </ScrollView>
            
            <TouchableOpacity
                onPress={handleAddToList}
                style={styles.styleContainerButton}
            >
                <Text style={styles.styleTextButton}>Adicionar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    styleTextInput: {
        height: 50,
        width: '90%',
        borderWidth: 1,
        borderRadius: 8,
        marginTop: 24
    },
    styleContainer: {
        backgroundColor: '#fff',
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    styleContainerButton: {
        height: 50,
        width: '90%',
        backgroundColor: 'green',
        justifyContent: 'center', 
        alignItems: 'center',
        borderRadius: 8,
        position: 'absolute',
        bottom: 20
    },
    styleTextButton: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#fff'
    },
    contentViewItem: {
        height: 50,
        width: '100%',
        borderWidth: 1,
        borderRadius: 5,
        marginTop: 12,
        borderColor: '#eee',
        justifyContent: 'center',
        paddingLeft: 14
    }
})
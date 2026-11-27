import React from 'react'
import { TextInput, StyleSheet } from 'react-native';
import { FONTS } from '../Themes';

const Input = (props) =>{
    //console.log('Props===> ', props);
    return(
        <TextInput
            style={styles.input}
            placeholder={props.placeholder}
            id={props.id}
            value={props.value}
            autoCorrect={props.autoCorrect}
            onChangeText={props.onChangeText}
            onFocus={props.onFocus}
            secureTextEntry={props.secureTextEntry}
            keyboardType={props.keyboardType}
        >
        </TextInput>
    );
};

const styles = StyleSheet.create({
    input:{
        ...FONTS.h4,
        //  width:'100%',
        // height:60,
        // backgroundColor:'white',
        // margin:10,
        // borderRadius:20,
        // padding:10,
        // borderWidth:2,
        // borderColor:'orange',
    },
}) ;
export default Input;
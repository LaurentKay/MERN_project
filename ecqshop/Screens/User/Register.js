import React, { useEffect, useState } from 'react';
import {View, Text, StyleSheet, Button } from 'react-native';
import FormContainer from '../../Shared/Form/FormContainer';
import Input from '../../Shared/Form/Input';
import Error from '../../Shared/Error';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Toast from 'react-native-toast-message';
import EcqButton from '../../Shared/STyledComponents/EcqButton';
import {COLORS, FONTS} from '../../Shared/Themes';

import axios from 'axios';
import baseURL from '../../assets/common/baseUrl';

const Register = (props) =>{
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [lname, setLName] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const register = () => {
        if(email === '' || name === '' || lname === '' || phone === '' || password === ''){
            setError('Please fill in the form values correctly');
            return;
        }
        let user = {
            name: name,
            lname:lname,
            email: email,
            password: password,
            phone: phone,
            isAdmin: false,
            terms:true,
            status:true,
        };

        axios
            .post(`${baseURL}users/register`, user)
            .then(res => {
                if(res.status === 200){
                    Toast.show({
                        topOffset: 60,
                        type: "success",
                        text1: "Registration Succeeded",
                        text2: "Please login into your account"
                    });
                    setTimeout(() => {
                        props.navigation.navigate("Login");
                    }, 500);
                }
            })
            .catch(error => {
                Toast.show({
                    topOffset: 60,
                    type: "error",
                    text1: "Registration Unsuccessful",
                    text2: "Please try again"
                });
            });
    }
    return(
        <KeyboardAwareScrollView
            viewIsInsideTabBar={true}
            extraHeight={200}
            enableOnAndroid={true}
        >
            <FormContainer title="">
                <Text style={styles.title}>Customer Registration</Text>
                <View style={{ width:'100%', paddingHorizontal:22  }}>
                <View style={{ flexDirection:'column', marginBottom:6 }}>
                    <Text style={{ ...FONTS.h4, color:'black' }}>Email</Text>
                    <View style={{ 
                        height:44,
                        width:'100%',
                        borderColor:COLORS.secondaryGray,
                        borderWidth:1,
                        borderRadius:4,
                        marginVertical:6,
                        justifyContent:'center',
                        paddingLeft:8,
                     }}
                     >
                        <Input
                            // placeholder={"Email"}
                            name={"email"}
                            id={"email"}
                            onChangeText={(text) => setEmail(text.toLowerCase())}
                        />
                    </View>
                </View>
                <View style={{ flexDirection:'column', marginBottom:6 }}>
                    <Text style={{ ...FONTS.h4, color:'black' }}>Name</Text>
                    <View style={{ 
                        height:44,
                        width:'100%',
                        borderColor:COLORS.secondaryGray,
                        borderWidth:1,
                        borderRadius:4,
                        marginVertical:6,
                        justifyContent:'center',
                        paddingLeft:8,
                     }}
                     >
                        <Input
                            // placeholder={"Name"}
                            name={"name"}
                            id={"name"}
                            onChangeText={(text) => setName(text)}
                        />
                    </View>
                </View>
                <View style={{ flexDirection:'column', marginBottom:6 }}>
                    <Text style={{ ...FONTS.h4, color:'black' }}>Last Name</Text>
                    <View style={{ 
                        height:44,
                        width:'100%',
                        borderColor:COLORS.secondaryGray,
                        borderWidth:1,
                        borderRadius:4,
                        marginVertical:6,
                        justifyContent:'center',
                        paddingLeft:8,
                     }}
                     >
                        <Input
                            // placeholder={"Last Name"}
                            name={"lname"}
                            id={"lname"}
                            onChangeText={(text) => setLName(text)}
                        />
                    </View>
                </View>
                <View style={{ flexDirection:'column', marginBottom:6 }}>
                    <Text style={{ ...FONTS.h4, color:'black' }}>Phone Number</Text>
                    <View style={{ 
                        height:44,
                        width:'100%',
                        borderColor:COLORS.secondaryGray,
                        borderWidth:1,
                        borderRadius:4,
                        marginVertical:6,
                        justifyContent:'center',
                        paddingLeft:8,
                     }}
                     >
                        <Input
                            // placeholder={"Phone Number"}
                            name={"phone"}
                            id={"phone"}
                            keyboardType={"numeric"}
                            onChangeText={(text) => setPhone(text)}
                        />
                    </View>
                </View>
                <View style={{ flexDirection:'column', marginBottom:6 }}>
                    <Text style={{ ...FONTS.h4, color:'black' }}>Password</Text>
                    <View style={{ 
                        height:44,
                        width:'100%',
                        borderColor:COLORS.secondaryGray,
                        borderWidth:1,
                        borderRadius:4,
                        marginVertical:6,
                        justifyContent:'center',
                        paddingLeft:8,
                     }}
                     >
                        <Input
                            // placeholder={"Password"}
                            name={"password"}
                            id={"password"}
                            secureTextEntry={true}
                            onChangeText={(text) => setPassword(text)}
                        />
                    </View>
                </View>
                <View style={styles.buttonGroup}>
                    {error ? <Error message={error} /> : null}
                </View>
                <View style={styles.buttonGroup}>
                    <EcqButton large primary onPress={() => register()} >
                        <Text style={{color:'white'}}>Register</Text>
                    </EcqButton>
                </View>
                <View style={styles.buttonGroup}>
                    <EcqButton large secondary  onPress={() => props.navigation.navigate("Login")} >
                        <Text style={{color:'white'}}>Back to Login</Text>
                    </EcqButton>
                </View>
                </View>
            </FormContainer>
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    buttonGroup:{
        width:'100%',
        marginTop:10,
        alignItems:'center',
    },
    title:{
        fontSize:21,
        textAlign:'center',
        fontWeight:'500',
        color:'black',
    },
})
export default Register;
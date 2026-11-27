import React, { useState, useContext, useEffect } from 'react';
import {View, Text, StyleSheet, Button, Dimensions } from 'react-native';
import {SafeAreaView } from 'react-native-safe-area-context';
import Error from '../../Shared/Error';
import FormContainer from '../../Shared/Form/FormContainer';
import Input from '../../Shared/Form/Input';
import EcqButton from '../../Shared/STyledComponents/EcqButton';

//Context API
import AuthGlobal from '../../Context/store/AuthGlobal';
import { LoginUser } from '../../Context/actions/Auth.actions';
import { COLORS, FONTS } from '../../Shared/Themes';

var {height, width} = Dimensions.get('window');
const Login = (props) =>{
    const context = useContext(AuthGlobal);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState("");

    useEffect(() =>{
        if(context.stateUser.isAuthenticated === true){
            props.navigation.navigate("User Profile");
        }
    },[context.stateUser.isAuthenticated])
    const handleSubmit = () => {
        const user = {
            email,
            password
        }

        if(email === "" || password === ""){
            setError("Please fill in your credentials");
        }else{
            LoginUser(user, context.dispatch);
        }
    }
    return(
        // <SafeAreaView style={{ flex:1, backgrouColor:COLORS.white, paddingHorizontal:22 }}>
            <FormContainer title="">
                <View style={{ width:'100%', paddingHorizontal:22,justifyContent:'center' }}>
                    <Text style={styles.title}>Login</Text>
                    <View style={{ flexDirection:'column', marginBottom:6,width:'100%'}}>
                        <Text style={{...FONTS.h4, color:'black' }}>Email</Text>
                        <View style={{ 
                            height:44,
                            width:'100%',
                            borderColor:COLORS.secondaryGray,
                            borderWidth:1,
                            borderRadius:4,
                            marginVertical:6,
                            justifyContent:'center',
                            paddingLeft:8
                         }}
                         >
                            <Input
                                // placeholder={"Enter Email"}
                                name={"email"}
                                id={"email"}
                                value={email}
                                onChangeText={(text) => setEmail(text.toLowerCase())}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection:'column', marginBottom:6,width:'100%' }}>
                        <Text style={{...FONTS.h4, color:'black' }}>Password</Text>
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
                                // placeholder={"Enter Password"}
                                name={"password"}
                                id={"password"}
                                secureTextEntry={true}
                                value={password}
                                onChangeText={(text) =>setPassword(text)}
                            />
                        </View>
                    </View>
                    <View style={styles.buttonGroup }>
                        {error ? <Error message={error} /> : null}
                    </View>
                    <View style={styles.buttonGroup}>
                        <EcqButton primary large onPress={() => handleSubmit()}>
                            <Text style={{color:'white'}}>Login</Text>
                        </EcqButton>
                    </View>
                    <View style={[{marginTop:40}, styles.buttonGroup]}>
                        <Text style={styles.middleText}>Don't have an account yet?</Text>
                        <EcqButton secondary large
                            onPress={() => props.navigation.navigate("Register")}>
                                <Text style={{color:'white'}}>Register</Text>
                        </EcqButton>
                    </View>
                </View>
            </FormContainer>
        // </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    buttonGroup:{
        width:'100%',
        alignItems:'center',
    },
    middleText:{
        marginBottom: 20,
        alignSelf: 'center',
    },
    title:{
        fontSize:21,
        textAlign:'center',
        fontWeight:'500',
        color:'black',
    },
})
export default Login;
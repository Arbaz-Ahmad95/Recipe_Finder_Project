import { useSignUp } from '@clerk/clerk-expo';
import { useState } from 'react';

import { authStyles } from '../../assets/Style/auth-styles';
import { COLORS } from "../../assets/Constants/colors.js";

import {Image} from 'expo-image';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";

 

const VerifyEmail=({email , onBack})=>{
    const {isLoaded, signUp, setActive}=useSignUp();
    const [code,setCode]=useState('');
    const [loading,setLoading]=useState(false);

const handleVerification=async ()=>{
    if(!isLoaded)return ;
   setLoading(true);
    try{
        const signUpAttempt = await signUp.attemptEmailAddressVerification({code})
        if (signUpAttempt.status === 'complete') {
            await setActive({session: signUpAttempt.createdSessionId});
            Alert.alert('Email verified successfully! You are now signed in.');
        } else {
            Alert.alert('Verification failed', 'Please check your code and try again.');
            console.error(JSON.stringify(signUpAttempt, null, 2));
        }


    } catch (error) {
        Alert.alert('Verification error', error.errors?.message  || 'An error occurred during verification.');
        console.error('Verification error:', error);
    }finally {
        setLoading(false);
    }

}

    return(
        <View  style={authStyles.container}>
            <KeyboardAvoidingView
               behavior={Platform.OS === "ios" ? "padding" : "height"}
               style={authStyles.keyboardView}
               keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}>

                <ScrollView
                  contentContainerStyle={authStyles.scrollContent}
                    showsVerticalScrollIndicator={false}
                
                >
                  {/* image container */}
                
                    <View style={authStyles.imageContainer}>
                            <Image
                              source={require("../../assets/images/i3.png")}
                              style={authStyles.image}
                              contentFit="contain"
                            />
                        </View>

                          <Text style={authStyles.title}>Verify Your Email</Text>
                          <Text style={authStyles.subtitle}>We&apos;ve sent a verification code to {email}</Text>
                       
                    <View style={authStyles.formContainer}>
                        {/* Verification code Input */}
                         <View style={authStyles.inputContainer}>
                             <TextInput
                               style={authStyles.textInput}
                               placeholder=" Enter verification code"
                               placeholderTextColor={COLORS.textLight}
                               keyboardType="number-pad"
                               autoCapitalize="none"
                               value={code}
                               onChangeText={setCode}
                             
                             />
                        </View>



                        {/* verify Button */}
                       
                           <TouchableOpacity
                             style={[authStyles.authButton, loading && authStyles.buttonDisabled]}
                             onPress={handleVerification}
                            disabled={loading}
                           activeOpacity={0.8}
                                   >
                                     <Text style={authStyles.buttonText}>
                                       {loading ? 'Verifying...' : 'Verify Email'}
                                     </Text>
                        </TouchableOpacity>
                        
                     {/* back to sign up */}
                     <TouchableOpacity style={authStyles.linkContainer} onPress={onBack}>
                        <Text style={authStyles.linkText}>Back to Sign Up</Text>

                     </TouchableOpacity>


                    </View>

                </ScrollView>
                
            </KeyboardAvoidingView>
        </View>
    )
}

export default VerifyEmail;
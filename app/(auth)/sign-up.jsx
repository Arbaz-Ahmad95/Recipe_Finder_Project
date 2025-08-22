import { useSignUp } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { authStyles } from '../../assets/Style/auth-styles';
import {Image} from 'expo-image';
import { COLORS } from "../../assets/Constants/colors.js";
import VerifyEmail from './verify-email.jsx';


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

import {Ionicons } from "@expo/vector-icons";

const SignUpScreen=()=>{

    const router = useRouter();
    // You can add your sign-up logic here, such as using Clerk's sign-up methods
    const {isLoaded, signUp} = useSignUp();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pendingVerification, setPendingVerification] = useState(false);


    const handleSignUp = async () => {
        if (!email || !password) {
           return Alert.alert('Please fill in all fields');
           
        }
        if(password.length < 6) {
          return Alert.alert('Password must be at least 6 characters long');
           
        }

        if(!isLoaded) {
            return Alert.alert('Clerk is loading, please wait');
        }
        setLoading(true);
        try {
            const signUpResponse = await signUp.create({
                emailAddress: email,
                password: password,
            });

            await signUp.prepareEmailAddressVerification({strategy:"email_code"});
            setPendingVerification(true);
            Alert.alert('Verification email sent! Please check your inbox.');
           
        }catch (error) {
            console.error('Sign up error:', error);
            Alert.alert('Sign up failed', error.message || 'An error occurred during sign up.');
        }finally{
            setLoading(false);
        }
    };
    if (pendingVerification) return <VerifyEmail email={email} onBack={()=>
      setPendingVerification(false)}/>


    return(
        <View style={authStyles.container}>
            <KeyboardAvoidingView
             behavior= {Platform.OS === 'ios' ? 'padding' : 'height'}
             keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
                style={authStyles.keyboardView}
            >
               <ScrollView 
                 contentContainerStyle={authStyles.scrollContent}
                    showsVerticalScrollIndicator={false}
               >

                {/* image container */}

                  <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i2.png")}
              style={authStyles.image}
              contentFit="contain"
            />
          </View>


          <Text style={authStyles.title}>Create Account</Text>

          <View style={authStyles.formContainer}>
            <View style={authStyles.inputContainer}>
              <TextInput
                style={authStyles.textInput}
                placeholder=" Enter email"
                placeholderTextColor={COLORS.textLight} 
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* password Input */}
            <View style={authStyles.inputContainer}>
              <TextInput
                style={authStyles.textInput} 
                placeholder="Enter Password"
                placeholderTextColor={COLORS.textLight}
                value={password} 
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              
                 />

                 <TouchableOpacity
                    style={authStyles.eyeButton}
                    onPress={() => setShowPassword(!showPassword)}
                   
                 >

                    <Ionicons
                      name={showPassword ? "eye-outline" : "eye-off-outline"}
                      size={24}
                      color={COLORS.textLight}
                    />
                 </TouchableOpacity>
            </View>

            {/* Sign up button */}
            <TouchableOpacity
              style={[authStyles.authButton, loading && authStyles.buttonDisabled]}
              onPress={handleSignUp}
              disabled={loading}
                activeOpacity={0.8}
            >
              <Text style={authStyles.buttonText}>
                {loading ? 'Creating Account...' : 'Sign Up'}
              </Text>
            </TouchableOpacity>

            {/* sign In Link */}
            <TouchableOpacity style={authStyles.linkContainer} onPress={()=> router.back()}>
                <Text style={authStyles.linkText}>
                    Already have an account? <Text style={authStyles.link}>Sign In</Text>
                    </Text>
            </TouchableOpacity>

            

         </View>
         
                   
                
                </ScrollView> 

            </KeyboardAvoidingView>
        </View>
    )
}

export default SignUpScreen;
import { useSignIn } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { COLORS } from "../../assets/Constants/colors.js";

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
import { authStyles } from "../../assets/Style/auth-styles";
import { useState } from "react";
import { Image } from "expo-image";
import {Ionicons } from "@expo/vector-icons";

const SignInScreen = () => {
  const router = useRouter();
  const { signIn, isLoaded, setActive } = useSignIn();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter your email and password");
      return;
    }
    if (!isLoaded) {
      Alert.alert("Error", "Clerk is loading, please wait");
      return;
    }
    setLoading(true);
    try {
      const signInAttempt = await signIn.create({
        identifier: email,
        password: password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.push("/");
      } else {
        Alert.alert("Error", "Sign in failed, please try again");
        console.log("Sign in attempt failed:", signInAttempt);
      }
    } catch (error) {
      console.error("Sign in error:", error);
      Alert.alert("Error", "An error occurred while signing in, please try again");
    } finally {
      setLoading(false);
    }
  };

   

  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        style={authStyles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i1.png")}
              style={authStyles.image}
              contentFit="contain"
            />
          </View>

          <Text style={authStyles.title}>Welcome Back</Text>
        <View style={authStyles.formContainer}>
          <View style={authStyles.inputContainer}>
          <TextInput
            style={authStyles.textInput}
            placeholder="Enter Email"
            placeholderTextColor={COLORS.textLight}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          </View>

        <View style={authStyles.inputContainer}>
          <TextInput
            style={authStyles.textInput}
            placeholder="Enter Password"
            placeholderTextColor={COLORS.textLight}
            autoCapitalize="none"
            secureTextEntry={!showPassword}
            keyboardType="default"
            value={password}
            onChangeText={setPassword}
          />

          < TouchableOpacity
            style={authStyles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
            activeOpacity={0.7}
           
          >
            <Ionicons 
             name={showPassword ? "eye-outling" : "eye-off-outline"}
             size={24}
             color={COLORS.textLight}
             style={authStyles.eyeButton}
             onPress={() => setShowPassword(!showPassword)}
            />
          </TouchableOpacity>
          </View>

          

      <TouchableOpacity
          style={[authStyles.authButton,loading && authStyles.buttonDisabled]}   
            onPress={handleSignIn}
            disabled={loading}
            activeOpacity={0.8}
            >
        <Text style={authStyles.buttonText}>
              {loading ? "Signing in..." : "Sign In"}
            </Text>
        </TouchableOpacity>


        {/* Sign Up Link */}
        <TouchableOpacity
          style={authStyles.linkContainer}
          onPress={() => router.push("/(auth)/sign-up")}
          activeOpacity={0.7}
        >
          <Text style={authStyles.linkContainer}>
            Don't have an account?
            <Text style={authStyles.link}>Sign Up</Text>
          </Text>
        </TouchableOpacity>

      </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SignInScreen;

import { AuthFlow } from '@/components/auth-flow';

export default function LoginScreen() {
  const db = useSQLiteContext();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerOwner = async () => {
    try {
      if (!fullName || !email || !password) {
        Alert.alert("Missing fields", "Please fill in all fields.");
        return;
      }

      await saveOwner(db, {
        fullName,
        email,
        password,
      });

      Alert.alert("Success", "Owner registered successfully!");

      router.replace("/(tabs)/home");
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message.includes("UNIQUE constraint failed")
          ? "An owner with this email already exists."
          : "Unable to register the owner right now.";

      Alert.alert("Registration failed", message);
    }
  };

  return (
    <KeyboardAvoidingView
     behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
     style={styles.container}>

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
         <View style={styles.container}>
            <Text style={styles.logo}>🐾</Text>
              <Text style={styles.title}>Welcome to PawFriends</Text>
              <Text style={styles.subtitle}>Create your owner account</Text>

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={fullName}
                onChangeText={setFullName}
              />

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />

              <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity style={styles.button} onPress={registerOwner}>
                <Text style={styles.buttonText}>Register Owner</Text>
              </TouchableOpacity>

            <Text style={styles.loginText}>Already have an account? Log in</Text>
          </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}


import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        <Text style={styles.logo}>🌱 AgriConnect</Text>

        <Text style={styles.title}>
          Connecting Farmers, Empowering Agriculture
        </Text>

        <Text style={styles.subtitle}>
          Find agricultural services, connect with trusted
          providers and make farming easier.
        </Text>

        <View style={styles.illustration}>
          <Text style={styles.illustrationEmoji}>🚜</Text>
          <Text style={styles.illustrationEmoji}>🌾</Text>
          <Text style={styles.illustrationEmoji}>👨‍🌾</Text>
        </View>

        <Text style={styles.chooseTitle}>
          Get started with AgriConnect
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>I'm a Farmer</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>
            I'm a Service Provider
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Growing Together, Farming Better.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9F1',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#246B35',
    marginBottom: 35,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#193D25',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 15,
    color: '#667568',
    textAlign: 'center',
    lineHeight: 23,
  },
  illustration: {
    flexDirection: 'row',
    marginVertical: 35,
    gap: 20,
  },
  illustrationEmoji: {
    fontSize: 48,
  },
  chooseTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#193D25',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#246B35',
    width: '100%',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 17,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#246B35',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#246B35',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    color: '#7B897C',
    fontSize: 13,
    marginTop: 35,
  },
});


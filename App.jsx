import {
  View,
  Text,
  StatusBar,
  Pressable,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import StackNavigation from './src/navigators/StackNavigation';

const App = () => {

  return (
    <SafeAreaProvider style={{ backgroundColor: '#f2f2f2' }}>
      <StatusBar barStyle="dark-content" hidden={false} />
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
         <StackNavigation/>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 15,
  },
  textInput: {
    flex: 1,
    color: '#000',
    fontSize: 16,
    borderBottomColor: '#7f8b99',
    borderBottomWidth: 0.2,
    padding: 5,
  },
});

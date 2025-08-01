import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/welcomeScreen';
import ManageCategories from '../screens/manageCategoriesScreen';
import Search from '../screens/searchScreen';
import BackIcon from 'react-native-vector-icons/Ionicons';
import CloseIcon from 'react-native-vector-icons/AntDesign';
import TabNavigation from './TabNavigation';
import { useState } from 'react';
import DrawerNavigation from './DrawerNavigation';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  const [searchText, setSearchText] = useState('');
  const [searchValue, setSearchValue] = useState('');

  const handleSearchText = text => {
    if (text !== '') {
      setSearchText(true);
    }
    setSearchText(text);
  };

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={WelcomeScreen} />
      <Stack.Screen name="MainApp" component={DrawerNavigation} />
      <Stack.Screen
        name="ManageCategorie"
        component={ManageCategories}
        options={({ navigation }) => ({
          headerShown: true,
          header: () => (
            <View style={styles.customHeader}>
              <Pressable
                style={{ marginRight: 15 }}
                onPress={() => navigation.goBack()}
              >
                <BackIcon name="arrow-back" size={25} />
              </Pressable>
              <Text style={{ fontSize: 18, fontWeight: '600' }}>
                Manage Categories
              </Text>
            </View>
          ),
        })}
      />
      <Stack.Screen
        name="Search"
        component={Search}
        options={({ navigation }) => ({
          headerShown: true,
          header: () => (
            <View style={styles.customHeader}>
              <Pressable
                style={{ marginRight: 15 }}
                onPress={() => navigation.goBack()}
              >
                <BackIcon name="arrow-back" size={25} />
              </Pressable>
              <TextInput
                style={styles.textInput}
                value={searchText}
                placeholder="Search..."
                placeholderTextColor="#7f8b99"
                onChangeText={text => handleSearchText(text)}
              />
              {searchText.length > 0 && (
                <TouchableOpacity
                  style={{ position: 'absolute', right: 20, bottom: 20 }}
                  onPress={() => setSearchText('')}
                >
                  <CloseIcon name="close" color="#7f8b99" size={22} />
                </TouchableOpacity>
              )}
            </View>
          ),
        })}
      />
    </Stack.Navigator>
  );
};

export default StackNavigation;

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

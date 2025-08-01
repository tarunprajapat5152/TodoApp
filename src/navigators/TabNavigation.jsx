import { View, Text, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MenuIcon from 'react-native-vector-icons/Feather';
import CalenderIcon from 'react-native-vector-icons/Ionicons';
import AddIcon from 'react-native-vector-icons/Ionicons';
import NoteIcon from 'react-native-vector-icons/Ionicons';
import MineIcon from 'react-native-vector-icons/Entypo';
import HomeScreen from '../screens/homeScreen';
import Calender from '../screens/calanderScreen';
import Note from '../screens/notesScreen';
import Add from '../screens/addScreen';
import Setting from '../screens/settingScreen';
import IconComponent from '../components/icon';
import Mine from '../screens/mineScreen';

const TabNav = createBottomTabNavigator();

const TabNavigation = () => {
  const tabs = [
     {
      name: 'Menu',
      component: HomeScreen,
      icon: MenuIcon,
      iconName: 'menu',
      isMenu: true
    },
     {
      name: 'Note',
      component: HomeScreen,
      icon: NoteIcon,
      iconName: 'document-text',
    },
    {
      name: 'Calender',
      component: Calender,
      icon: CalenderIcon,
      iconName: 'calendar-number',
    },
    {
      name: 'Mine',
      component: Mine,
      icon: MineIcon,
      iconName: 'user',
    },
  ];

  return (
    <TabNav.Navigator initialRouteName='Note' screenOptions={{ headerShown: false, tabBarShowLabel: false }}>
      {tabs.map((tab, index) => (
        <TabNav.Screen
          key={index}
          name={tab.name}
          component={tab.component}
          listeners={({navigation}) => ({
              tabPress: (e) => {
                if(tab.isMenu){
                  e.preventDefault();
                  navigation.openDrawer();
                }
              }
          })}
          options={{
            tabBarIcon: ({focused}) => (
              <View style={tab.name === 'Add' ? styles.addBtn : {}}>
                <IconComponent
                  Icon={tab.icon}
                  iconName={tab.iconName}
                  color={focused ? '#4285ea' : '#c5ccd2'}
                  size={25}
                />
              </View>
            ),
          }}
        />
      ))}
    </TabNav.Navigator>
  );
};

export default TabNavigation;

const styles = StyleSheet.create({
  addBtn: {
    backgroundColor: '#B9D7FF',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 1,
    elevation: 6,
  },
});

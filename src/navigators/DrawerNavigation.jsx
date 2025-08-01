import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import TabNavigation from './TabNavigation';
import CustomDrawer from '../components/customDrawer';

const DrawerNavigation = () => {

  const Drawer = createDrawerNavigator();

  return (
   <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />} screenOptions={{headerShown: false}}>
      <Drawer.Screen name='MainTabs' component={TabNavigation}/>
   </Drawer.Navigator>
  )
}

export default DrawerNavigation
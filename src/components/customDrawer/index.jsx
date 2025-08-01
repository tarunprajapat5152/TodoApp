import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Pressable,
} from 'react-native';
import React from 'react';
import { todoBg } from '../../assets/constant/Image';
import IconComponent from '../icon';
import NoteIcon from 'react-native-vector-icons/Ionicons';
import CalenderIcon from 'react-native-vector-icons/Ionicons';
import MineIcon from 'react-native-vector-icons/Entypo';
import StarIcon from 'react-native-vector-icons/AntDesign';
import GridIcon from 'react-native-vector-icons/Entypo';
import ThemeIcon from 'react-native-vector-icons/FontAwesome5';

const CustomDrawer = ({navigation}) => {
  const icon = [
    {
      icon: NoteIcon,
      iconName: 'document-text',
      screenName: 'Note',
    },
    {
      icon: CalenderIcon,
      iconName: 'calendar-number',
      screenName: 'Calender',
    },
    {
      icon: MineIcon,
      iconName: 'user',
      screenName: 'Mine',
    },
    {
      icon: StarIcon,
      iconName: 'star',
      screenName: 'Starred Tasks',
    },
    {
      icon: GridIcon,
      iconName: 'grid',
      screenName: 'Category',
    },
    {
      icon: ThemeIcon,
      iconName: 'paint-brush',
      screenName: 'Theme',
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        style={{ height: 100, justifyContent: 'center', alignItems: 'center' }}
        source={todoBg}
      >
        <Text style={styles.headerText}>Todo-List</Text>
      </ImageBackground>
      <View style={{ flex: 1 }}>
        <View style={{ marginTop: 15 }}>
          {icon.map((item, key) => (
            <Pressable key={key} onPress={() => navigation.navigate('MainTabs', {screen: item.screenName})} >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 25,
                  marginVertical: 10,
                  marginHorizontal: 20,
                }}
              >
                <IconComponent
                  Icon={item.icon}
                  iconName={item.iconName}
                  color='#7dabf6'
                  size={22}
                />
                <Text>{item.screenName}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  headerText: {
    fontSize: 25,
    fontWeight: '700',
    color: '#fff',
  },
});

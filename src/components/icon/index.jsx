import { View, Text } from 'react-native';
import React from 'react';

const Icon = ({Icon, iconName, color, size}) => {
  return (
    <View>
      <Icon name={iconName} color={color} size={size}/>
    </View>
  );
};

export default Icon;

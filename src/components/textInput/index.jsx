import { View, Text, TextInput } from 'react-native';
import React, { useState } from 'react';
import CustomBtn from '../../screens/CustomBtn';

const TextInputComponent = ({ placeholder, value, setTask }) => {
  return (
    <View>
      <TextInput
        style={{ color: '#000' }}
        placeholder={placeholder}
        placeholderTextColor="#8e8e8e"
        value={value}
        onChangeText={text => setTask(text)}
      />
    </View>
  );
};

export default TextInputComponent;

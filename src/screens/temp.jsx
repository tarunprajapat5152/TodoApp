import { View, Text, Touchable, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import TextInputComponent from '../components/textInput';
import CustomBtn from './CustomBtn';


const Task = () => {
  const [text, setText] = useState('');
  const [pass, setPass] = useState('');
  
  const btn = [
  {
    id: 1,
    name: 'btn1',
    action: () => {
        console.log(text, pass)
    }
  },
  {
    id: 2,
    name: 'btn2',
    action: () => {
        console.log("onClick1")
    }
  },
  {
    id: 3,
    name: 'btn3',
    action: () => {
        console.log("onClick2")
    }
  },
];
  return (
    <View>
      <TextInputComponent placeholder="Enter email" setText={setText} />
      <TextInputComponent placeholder="password" setText={setPass} />
      {btn.map((item, index) => (
        <View>
            <CustomBtn name='Custom btn' data={item.action}/>
        </View>

      ))}
    </View>
  );
};

export default Task;

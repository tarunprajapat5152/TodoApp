import {
  View,
  Text,
  Touchable,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import React from 'react';

const CustomBtn = ({ name, data }) => {
  return (
    <View>
      <TouchableOpacity
        style={[styles.btn, { padding: 14 }]}
        onPress={() => {
          data();
        }}
      >
        <Text>{name}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomBtn;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: 'skyblue',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 15,
  },
});

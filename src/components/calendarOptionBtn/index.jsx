import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const OptionBtn = ({ title, selected }) => {
  return (
    <View>
      <Text
        style={[
          styles.btn,
          {
            backgroundColor: selected === title ? '#7dabf6' : '#f2f5f7',
            color: selected === title ? '#fff' : '#7f8b99',
          },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};

export default OptionBtn;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#f2f5f7',
    padding: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
});

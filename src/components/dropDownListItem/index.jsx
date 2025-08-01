import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import IconComponent from '../icon';

const DropDownListItem = props => {
  const {
    item,
    value,
    setValue,
    setIsClicked,
    handleSearch,
    searchRef,
    setCategorie,
    setFocusedStyle,
  } = props;
  const selected = value === item.text;

  return (
    <View style={{ margin: 5 }}>
      <TouchableOpacity
        style={[
          styles.dropdownList,
          selected && {
            backgroundColor: '#93C5FD',
            borderRadius: 10,
            transform: [{ scale: 1.02 }],
          },
        ]}
        activeOpacity={0.4}
        onPress={() => {
          setValue(item.text);
          setCategorie(item.text);
          setIsClicked(false);
          setFocusedStyle("#000")
          handleSearch('');
          searchRef.current.clear();
        }}
      >
        <IconComponent
          Icon={item.icon}
          iconName={item.iconName}
          color={item.color}
          size={22}
        />
        <Text style={{ marginLeft: 15 }}>{item.text}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DropDownListItem;

const styles = StyleSheet.create({
  dropdownList: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBlockColor: '#8e8e8e',
    padding: 8,
  },
});

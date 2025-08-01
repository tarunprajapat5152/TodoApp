import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DropdownIcon from 'react-native-vector-icons/MaterialIcons';
import ShoppingIcon from 'react-native-vector-icons/Ionicons';
import PersonalIcon from 'react-native-vector-icons/Feather';
import CartIcon from 'react-native-vector-icons/FontAwesome';
import HelthIcon from 'react-native-vector-icons/FontAwesome5';
import DropDownListItem from '../dropDownListItem';

const data = [
  {
    icon: ShoppingIcon,
    iconName: 'bag',
    color: '#4B6CB7',
    text: 'Work',
  },
  {
    icon: PersonalIcon,
    iconName: 'user',
    color: '#FF8C69',
    text: 'Personal',
  },
  {
    icon: CartIcon,
    iconName: 'shopping-cart',
    color: '#10B981',
    text: 'Shopping',
  },
  {
    icon: HelthIcon,
    iconName: 'heartbeat',
    color: '#F472B6',
    text: 'Health',
  },
];

const DropdownComponent = ({setCategorie}) => {
  const [list, setList] = useState(data);
  const [value, setValue] = useState('Select Categorie...');
  const [isClicked, setIsClicked] = useState(false);
  const [focusedStyle, setFocusedStyle] = useState('#8e8e8e')

  const fadeAni = useRef(new Animated.Value(0)).current;
  const slideAni = useRef(new Animated.Value(0)).current;

  const searchRef = useRef(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAni, {
        toValue: isClicked ? 1 : 0,
        duration: isClicked ? 300 : 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAni, {
        toValue: isClicked ? 1 : 0,
        duration: isClicked ? 300 : 200,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isClicked]);

  const handleSearch = text => {
    if (text !== '') {
      const searchData = data.filter(item => {
        return item.text.toLocaleLowerCase().includes(text.toLocaleLowerCase());
      });
      setList(searchData);
    } else {
      setList(data);
    }
  };

  const hightAni = slideAni.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 230],
  });

  return (
    <View>
      <TouchableOpacity
        style={styles.container}
        activeOpacity={0.8}
        onPress={() => setIsClicked(!isClicked)}
      >
        <Text style={{color: focusedStyle}}>{value}</Text>
        <DropdownIcon
          name={isClicked ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
          size={25}
          color="#A1A1A1"
        />
      </TouchableOpacity>

      <Animated.View style={{ height: hightAni, overflow: 'hidden' }}>
        <Animated.View style={[styles.dropDown, { opacity: fadeAni }]}>
          <TextInput
            ref={searchRef}
            style={styles.textInput}
            placeholder="search"
            placeholderTextColor="#8e8e8e"
            onChangeText={text => handleSearch(text)}
          />
          <FlatList
            data={list}
            renderItem={({ item }) => (
              <DropDownListItem
                item={item}
                value={value}
                setValue={setValue}
                setIsClicked={setIsClicked}
                handleSearch={handleSearch}
                searchRef={searchRef}
                setCategorie={setCategorie}
                setFocusedStyle={setFocusedStyle}
              />
            )}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: '#B9D7FF',
    padding: 14,
    elevation: 5,
  },
  taskTitle: {
    color: '#8e8e8e',
  },
  dropDown: {
    flex: 1,
    marginTop: 15,
    padding: 14,
    backgroundColor: 'rgba(185, 215, 255, 1)',
    borderRadius: 15,
    elevation: 5,
  },
  textInput: {
    borderColor: '#8e8e8e',
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
    color: '#000',
  },
});

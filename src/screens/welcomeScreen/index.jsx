import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { welcomeImage } from '../../assets/constant/Image';

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.main}>
      <View>
        <Text style={styles.textHeader}>TodoApp</Text>
      </View>
      <View style={styles.wrappper}>
        <Image style={styles.image} source={welcomeImage} />
        <Text style={styles.textNormal}>Welcome to TodoApp</Text>
        <Text style={styles.textSub}>
          TodoApp will helps you to stay organized and perform your task much
          faster.
        </Text>
      </View>
      <View>
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.5}
          onPress={() => navigation.navigate('MainApp')}
        >
          <Text style={styles.btnText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: 'center',
  },
  textHeader: {
    color: '#7CA8F3',
    fontFamily: 'Inter-Medium',
    fontWeight: 500,
    fontSize: 25,
    marginTop: 10,
  },
  wrappper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: 300,
    width: 300,
  },
  textNormal: {
    fontWeight: 600,
    marginTop: 10,
    fontFamily: 'Inter-Regular',
    fontSize: 22,
    color: '#1A1A1A',
  },
  textSub: {
    color: '#A1A1A1',
    textAlign: 'center',
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    marginTop: 5,
    lineHeight: 20,
    fontWeight: 400,
    paddingHorizontal: 30,
  },
  btn: {
    width: 300,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#7CA8F3',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    elevation: 6,
  },
  btnText: {
    color: '#fff',
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    textAlign: 'center',
  },
});

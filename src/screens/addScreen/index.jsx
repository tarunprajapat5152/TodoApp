import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import TextInputComponent from '../../components/textInput';
import DropdownComponent from '../../components/dropdownComponent';
import { useState } from 'react';

const Add = props => {
  const [task, setTask] = useState('');
  const [categorie, setCategorie] = useState('');

  const navigation = props.navigation;

  const handleAdd = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formatteHour = hours % 12 === 0 ? 12 : hours % 12;
    const formatteTime = `${formatteHour}:${minutes < 10 ? '0' + minutes : minutes} ${ampm}`;

    if (!task || !categorie) return;

    const newTask = {
      id: Date.now(),
      task,
      categorie,
      time: formatteTime,
    };
    setTask('');
    navigation.navigate('Home', {newTask});
  };

  return (
    <View style={styles.main}>
      <Text style={styles.textHeader}>Add Yor Task here</Text>
      <View style={styles.textInputWrapper}>
        <Text style={styles.taskTitle}>Task Title</Text>
        <View style={styles.inputField}>
          <TextInputComponent placeholder="Enter task" value={task} setTask={setTask} />
        </View>
        <View>
          <Text style={styles.taskTitle}>Categories</Text>
          <DropdownComponent setCategorie={setCategorie} />
        </View>
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.5}
          onPress={() => handleAdd()}
        >
          <Text>Add Task</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Add;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
  },
  taskTitle: {
    margin: 5,
    marginLeft: 10,
    fontFamily: 'SairaCondensed-Medium',
    fontSize: 15,
    color: '#A1A1A1',
  },
  textHeader: {
    textAlign: 'center',
    color: '#7CA8F3',
    fontFamily: 'SairaCondensed-Medium',
    fontWeight: 500,
    fontSize: 25,
  },
  textInputWrapper: {
    padding: 15,
    margin: 25,
    backgroundColor: '#fff',
    elevation: 5,
    borderRadius: 15,
  },
  inputField: {
    backgroundColor: '#B9D7FF',
    borderRadius: 15,
    padding: 6,
    elevation: 5,
  },
  btn: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 10,
    backgroundColor: '#B9D7FF',
    padding: 14,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    elevation: 5,
  },
});

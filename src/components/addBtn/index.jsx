import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import React, { useState } from 'react';
import AddIcon from 'react-native-vector-icons/Ionicons';
import AddTak from '../addTaskModal';

const AddBtn = ({isActive}) => {
  const [showAddTask, setShowAddTask] = useState(false);

  return (
    <View>
      <Pressable style={styles.addBtn} onPress={() => setShowAddTask(true)}>
        <AddIcon name="add-outline" color="#fff" size={28} />
      </Pressable>

      <Modal transparent={true} visible={showAddTask}>
        <AddTak isActive={isActive} setShowAddTask={setShowAddTask} />
      </Modal>
    </View>
  );
};

export default AddBtn;

const styles = StyleSheet.create({
  addBtn: {
    position: 'absolute',
    right: 20,
    bottom: 96,
    backgroundColor: '#7dabf6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 50,
  },
});

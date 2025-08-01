import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Alert,
} from 'react-native';
import { useState } from 'react';
import Radio from 'react-native-vector-icons/Ionicons';
import IconComponent from '../icon';
import ModalComponent from '../modal';
import { Swipeable } from 'react-native-gesture-handler';
import StarIcon from 'react-native-vector-icons/Feather';
import CalendarIcon from 'react-native-vector-icons/Ionicons';
import DeleteIcon from 'react-native-vector-icons/MaterialIcons';
import { useDispatch } from 'react-redux';
import { removeTask } from '../../redux/todoSlice';

const TodoItem = props => {
  const { task } = props;
  const [isChecked, setIsChecked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState('');

  const dispatch = useDispatch();
  
  console.log('Task', task);
  
  const handleRemoveTask = (task) => {
    console.log("defjhurhfur", task)
    dispatch(removeTask({taskId: task.id, categorieName: task.categorieName}))
  }

  const RightAction = ({ task }) => {
    return (
      <View style={{ flexDirection: 'row', marginRight: 10 }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#e2eefe',
            padding: 10,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <StarIcon name="star" size={18} color="#7f8b99" />
          <Text style={{ fontSize: 8, color: '#7f8b99' }}>Star</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: '#7dabf6',
            padding: 10,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CalendarIcon name="calendar" size={18} color="#fff" />
          <Text style={{ fontSize: 8, color: '#fff' }}>Date</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: '#f04f4f',
            padding: 10,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => handleRemoveTask(task)}
        >
          <DeleteIcon name="delete" size={20} color="#fff" />
          <Text style={{ fontSize: 8, color: '#fff' }}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View>
        <Swipeable renderRightActions={() => <RightAction task={task} />}>
          <Pressable style={styles.todo}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => setIsChecked(!isChecked)}>
                <IconComponent
                  Icon={Radio}
                  iconName={isChecked ? 'radio-button-on' : 'radio-button-off'}
                  color="#7CA8F3"
                  size={25}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontFamily: 'Inter-Regular',
                  marginLeft: 10,
                  textDecorationLine: isChecked ? 'line-through' : 'none',
                  color: isChecked ? '#A1A1A1' : 'black',
                }}
              >
                {task.title}
              </Text>
            </View>
            <Text style={{ color: isChecked ? '#A1A1A1' : 'black' }}>
              {task.time}
            </Text>
          </Pressable>
        </Swipeable>
      </View>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  todo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f2f5f7',
    margin: 5,
    marginHorizontal: 15,
    padding: 10,
    borderRadius: 8,
    elevation: 2,
  },
  textTodo: {
    fontFamily: 'SairaCondensed-Medium',
    fontSize: 15,
  },
});

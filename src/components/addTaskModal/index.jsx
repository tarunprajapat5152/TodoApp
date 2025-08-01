import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  TouchableWithoutFeedback,
  Modal,
  ToastAndroid,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import Calenderr from 'react-native-vector-icons/Ionicons';
import SubTask from 'react-native-vector-icons/Feather';
import TaskAdd from 'react-native-vector-icons/MaterialIcons';
import { useEffect, useRef, useState } from 'react';
import AddIcon from 'react-native-vector-icons/Ionicons';
import { Calendar } from 'react-native-calendars';
import CalendarModal from '../calendarModal';
import { useDispatch, useSelector } from 'react-redux';
import { addCategorie, addTask } from '../../redux/todoSlice';
import { FlatList } from 'react-native';
import ModalComponent from '../modalComponent';

const AddTak = ({ isActive, setShowAddTask }) => {
  const [inputText, setInputText] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedCategorie, setSelectedCategorie] = useState(isActive);
  const [names, setNames] = useState('')

  const categorieRef = useRef({});
  const inputRef = useRef();

  const categories = useSelector(state => state.todo.categories);

  const dispatch = useDispatch();

  const addTodo = (selectCategorie, title) => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formatteHour = hours % 12 === 0 ? 12 : hours % 12;
    const formatteTime = `${formatteHour}:${
      minutes < 10 ? '0' + minutes : minutes
    } ${ampm}`;

    const newTask = {
      id: Date.now(),
      title,
      time: formatteTime,
    };
    dispatch(addTask({categorieName: selectCategorie, task: newTask}));
  };

  const handleAddCategorie = (categorie) => {
    dispatch(addCategorie(categorie));
  };

  useEffect(() => {
    Keyboard.addListener('keyboardDidHide', () => {
      setShowCategories(false);
    });
  }, []);

  return (
    <View style={{ flex: 1, }}>
      <TouchableWithoutFeedback
        onPress={() => {
          setShowCategories(false);
        }}
      >
        <View style={{ flex: 1 }}>
          <Pressable
            style={styles.modalView}
            onPress={() => setShowAddTask(false)}
          />
          <View style={styles.textInput}>
            <TextInput
              ref={inputRef}
              style={styles.input}
              placeholder="Add Task"
              placeholderTextColor="#7f8b99"
              onChangeText={text => setInputText(text)}
              onFocus={() => console.log('focused')}
              onBlur={() => console.log('blur')}
              onTouchStart={() => inputRef.current?.focus()}
            />
            <View
              style={[styles.styleModal, { justifyContent: 'space-between' }]}
            >
              <View
                style={[
                  styles.styleModal,
                  {
                    marginTop: 10,
                    gap: 20,
                  },
                ]}
              >
                <Pressable
                  ref={categorieRef}
                  style={styles.selectCategorieBtn}
                  onPress={() => {
                    categorieRef.current.measure(
                      (fx, fy, width, hight, px, py) => {
                        setModalPosition({ x: px, y: py - 210 });
                        setShowCategories(!showCategories);
                      },
                    );
                  }}
                >
                  <Text style={{ fontSize: 12, color: selectedCategorie !== 'All' || selectedCategorie === names ? '#7dabf6' : '#000' }}>
                    {selectedCategorie === 'All' ? 'No Categorie' : selectedCategorie}
                  </Text>
                </Pressable>
                <Pressable onPress={() => setShowCalendarModal(true)}>
                  <Calenderr name="calendar-clear" color="#7dabf6" size={20} />
                </Pressable>
                <SubTask name="share-2" color="#7f8b99" size={20} />
              </View>
              <Pressable
                onPress={() =>{
                  // console.log("CategorieId", categories)
                  inputText
                    ? (addTodo(selectedCategorie, inputText), setShowAddTask(false))
                    : ToastAndroid.show('Please input task', ToastAndroid.SHORT)
                }
                }
              >
                <TaskAdd
                  name="assistant-navigation"
                  color={inputText ? '#7dabf6' : '#abb2baff'}
                  size={50}
                />
              </Pressable>
            </View>
          </View>

          {/* Categories modal */}
          {showCategories && (
            <View
              style={{
                position: 'absolute',
                top: modalPosition.y,
                left: modalPosition.x,
              }}
            >
              <View style={[styles.innerModal]}>
                <FlatList
                  data={categories}
                  renderItem={({ item, key }) => {
                    const categorie = item.name === 'All' ? 'No Categorie' : item.name;
                    const isSelected = item.name === selectedCategorie;
                    const color = isSelected ? '#7dabf6' : '#000';
                    return (
                      <Pressable key={key} onPress={() => {setNames(item.name), setSelectedCategorie(item.name)}}>
                        <Text style={[styles.modalText, {color: color}]}>{categorie}</Text>
                      </Pressable>
                    );
                  }}
                />
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => setVisible(true)}
                >
                  <AddIcon name="add-outline" color="#7f8b99" size={20} />
                  <Text
                    style={[
                      styles.modalText,
                      { marginLeft: 5, color: '#7dabf6' },
                    ]}
                  >
                    Create New
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
      {showCalendarModal && (
        <CalendarModal setShowCalendarModal={setShowCalendarModal} />
      )}

      <ModalComponent
        visible={visible}
        setVisible={setVisible}
        handleAddCategorie={handleAddCategorie}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        setSelectedCategorie={setSelectedCategorie}
        setNames={setNames}
      />
    </View>
  );
};

export default AddTak;

const styles = StyleSheet.create({
  modalView: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  textInput: {
    flex: 1,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
    backgroundColor: '#fff',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    elevation: 10,
  },
  input: {
    backgroundColor: '#f2f5f7',
    borderRadius: 10,
    padding: 24,
    fontSize: 16,
    color: '#000',
  },
  selectCategorieBtn: {
    backgroundColor: '#f2f5f7',
    padding: 6,
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  styleModal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  innerModal: {
    height: 200,
    backgroundColor: '#fff',
    elevation: 5,
    padding: 8,
    paddingLeft: 20,
    paddingRight: 45,
    borderRadius: 10,
  },
  modalText: {
    marginVertical: 8,
    fontSize: 15,
  },
});

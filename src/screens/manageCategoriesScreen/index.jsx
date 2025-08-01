import { use, useEffect, useRef } from 'react';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  TouchableHighlight,
  TouchableOpacity,
} from 'react-native';
import { View, Text, StyleSheet } from 'react-native';
import More from 'react-native-vector-icons/Feather';
import AddIcon from 'react-native-vector-icons/Ionicons';
import HideIcon from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import { addCategorie, hideShowCategorie, removeCategorie, updateTask } from '../../redux/todoSlice';
import ModalComponent from '../../components/modalComponent';

const ManageCategories = props => {
  // const categories = props.route.params.categories;

  const categories = useSelector(state => state.todo.categories);
  console.log('fefef', categories);

  const [activeCategorie, setActiveCategorie] = useState(null);
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [selectedCategorie, setSelectedCategorie] = useState('');
  const [modalHeaderName, setModalHeaderName] = useState('');

  const moreRef = useRef({});
  const dispatch = useDispatch();

  const handleAddCategorie = categorie => {
    dispatch(addCategorie(categorie));
  };

  const handleUpdateCategorie = categorie => {
    const { selectedCategorie, input } = categorie;
    console.log('cccc', selectedCategorie, input);
    dispatch(updateTask({ selectedCategorie, input }));
  };

  const handleDeleteCategorie = (categorie) => {
    dispatch(removeCategorie(categorie))
  }

  const handleHideShowCategorie = (categorie) => {
    dispatch(hideShowCategorie(categorie));
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.headerText}>
        <Text style={styles.innerText}>
          Categories displayed on the homepage
        </Text>
      </View>
      <View style={{ margin: 15 }}>
        {categories.map((categorie, key) => (
          <View key={key}>
            {categorie.name !== 'All' ? (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 20,
                }}
              >
                <View style={[styles.listManageCategorie, { flex: 1 }]}>
                  <View
                    style={{
                      backgroundColor: '#7dabf6',
                      height: 10,
                      width: 10,
                      borderRadius: 20,
                      marginRight: 10,
                    }}
                  ></View>
                  <Text
                    style={{ width: '70%', fontSize: 16, flexWrap: 'wrap' }}
                  >
                    {categorie.name}
                  </Text>
                </View>
                <View style={styles.listManageCategorie}>
                  {!categorie.show && (
                    <HideIcon name="eye-off-sharp" size={20} color="#7f8b99" />
                  )}
                  <Text style={{ marginLeft: 15, fontSize: 16 }}>
                    {categorie.tasks.length}
                  </Text>
                  <TouchableHighlight
                    ref={ref => (moreRef.current[categorie.id] = ref)}
                    style={styles.moreBtn}
                    underlayColor="#ccc"
                    delayPressIn={100}
                    delayPressOut={150}
                    onPress={() => {
                      moreRef.current[categorie.id]?.measure(
                        (fx, fy, width, hight, px, py) => {
                          setModalPosition({ x: px, y: py - 5 });
                          setActiveCategorie(categorie);
                        },
                      );
                    }}
                  >
                    <More name="more-vertical" color="#7f8b99" size={22} />
                  </TouchableHighlight>
                </View>
              </View>
            ) : null}
          </View>
        ))}
        <TouchableOpacity
          activeOpacity={0.5}
          style={{ flexDirection: 'row', alignItems: 'center' }}
          onPress={() => {setVisible(true), setModalHeaderName('Create new category')}}
        >
          <AddIcon name="add-outline" color="#7dabf6" size={22} />
          <Text
            style={{
              marginLeft: 5,
              color: '#7dabf6',
              fontSize: 16,
              fontFamily: 'Inter-Bold',
            }}
          >
            Create New
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent={true}
        visible={!!activeCategorie}
        animationType="fade"
      >
        <View style={{ flex: 1 }}>
          <Pressable
            style={[styles.modalContainer]}
            onPress={() => setActiveCategorie(null)}
          >
            <View
              style={[
                styles.modalView,
                {
                  position: 'absolute',
                  top: modalPosition.y,
                  right: 26,
                },
              ]}
            >
              <Pressable
                style={styles.modalText}
                onPress={() => {
                  setIsEdit(true),
                    setVisible(true),
                    setModalHeaderName('Create new category'),
                    setSelectedCategorie(activeCategorie),
                    setActiveCategorie(null);
                }}
              >
                <Text>Edit</Text>
              </Pressable>
              <Pressable
                style={styles.modalText}
                onPress={() => {
                  handleHideShowCategorie(activeCategorie.name);
                  setActiveCategorie(null);
                }}
              >
                <Text>
                  {!activeCategorie?.show ? 'Show' : 'Hide'}
                </Text>
              </Pressable>
              <Pressable style={styles.modalText} onPress={() => {
                setVisible(true);
                setIsDelete(true);
                setModalHeaderName('Delete the category?')
                setSelectedCategorie(activeCategorie)
                setActiveCategorie(null)
              }}>
                <Text>Delete</Text>
              </Pressable>
            </View>
          </Pressable>
        </View>
      </Modal>

      <ModalComponent
        visible={visible}
        setVisible={setVisible}
        modalHeaderName={modalHeaderName}
        handleAddCategorie={handleAddCategorie}
        handleUpdateCategorie={handleUpdateCategorie}
        handleDeleteCategorie={handleDeleteCategorie}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        isDelete={isDelete}
        setIsDelete={setIsDelete}
        selectedCategorie={selectedCategorie}
      />
    </View>
  );
};

export default ManageCategories;

const styles = StyleSheet.create({
  headerText: {
    backgroundColor: '#e2eefe',
    padding: 8,
    alignItems: 'center',
  },
  innerText: {
    color: '#7f8b99',
  },
  listManageCategorie: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreBtn: {
    marginLeft: 10,
    padding: 5,
    borderRadius: 50,
  },
  modalContainer: {
    flex: 1,
  },
  modalView: {
    paddingHorizontal: 18,
    backgroundColor: '#fff',
    elevation: 10,
    borderRadius: 8,
  },
  modalText: {
    marginVertical: 12,
  },
});

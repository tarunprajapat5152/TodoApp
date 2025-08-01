import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Pressable,
  ScrollView,
  Modal,
  TouchableHighlight,
  Alert,
  BackHandler,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import More from 'react-native-vector-icons/Feather';
import TodoItem from '../../components/todoItems';
import { noTask } from '../../assets/constant/Image';
import MoreModal from '../../components/moreModal';
import SortUp from 'react-native-vector-icons/FontAwesome';
import SortDown from 'react-native-vector-icons/FontAwesome';
import AddBtn from '../../components/addBtn';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';

const HomeScreen = props => {
  const [isActive, setIsActive] = useState('All');
  const [categorieModal, setCategorieModal] = useState(false);
  const [showTask, setShowTask] = useState(true);

  const todoItems = useSelector(state => state.todo.categories);
  console.log('TodoItems', todoItems);
  console.log(todoItems);

  // const filterItems = todoItems.filter(
  //   item => isActive === 'All' || item.name === isActive,
  // );

  const filterItems = todoItems
    .filter(item => isActive === 'All' || item.name === isActive)
    .flatMap(item => item.tasks.map(task => ({
      ...task,
      categorieName: item.name
    })))
    .sort((a, b) => b.id - a.id);

  console.log('Filter Item', filterItems);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        BackHandler.exitApp();
        return true; // override default back behavior
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => backHandler.remove();
    }, []),
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.headerSection}>
        <ScrollView
          horizontal
          contentContainerStyle={{ gap: 20, paddingLeft: 15 }}
          style={styles.categoriesSection}
        >
          {todoItems.map(
            (categorie, key) =>
              categorie.show && (
                <Pressable
                  key={key}
                  style={[
                    styles.categoriesWrapper,
                    {
                      backgroundColor:
                        isActive === categorie.name ? '#7dabf6' : '#e2eefe',
                    },
                  ]}
                  onPress={() => setIsActive(categorie.name)}
                >
                  <Text
                    style={{
                      fontFamily: 'Inter-Regular',
                      color: isActive === categorie.name ? '#fff' : '#7f8b99',
                    }}
                  >
                    {categorie.name}
                  </Text>
                </Pressable>
              ),
          )}
        </ScrollView>
        <TouchableHighlight
          style={[styles.moreIcon]}
          underlayColor="#ccc"
          delayPressIn={500}
          delayPressOut={200}
          onPress={() => setCategorieModal(!categorieModal)}
        >
          <View>
            <More name="more-vertical" color="#7f8b99" size={22} />
          </View>
        </TouchableHighlight>
      </View>

      <View style={{ flex: 1 }}>
        {filterItems.length ? (
          <FlatList
            style={{ marginBottom: 10 }}
            data={filterItems}
            keyExtractor={item => item.id}
            ListHeaderComponent={() => (
              <View>
                <View style={{ flexDirection: 'row' }}>
                  <Text style={styles.todoHeaderText}>Today</Text>
                  <Pressable
                    style={{ padding: 8 }}
                    onPress={() => setShowTask(!showTask)}
                  >
                    {showTask ? (
                      <SortDown
                        style={{ marginTop: 1 }}
                        name="sort-down"
                        color="#7f8b99"
                        size={18}
                      />
                    ) : (
                      <SortUp
                        style={{ marginTop: 10 }}
                        name="sort-up"
                        color="#7f8b99"
                        size={18}
                      />
                    )}
                  </Pressable>
                </View>
              </View>
            )}
            renderItem={({ item, index }) => {
              console.log('Outer', item);
              return (
                showTask && (
                  <View>
                    {console.log('------- Inner')}
                    <TodoItem key={index} task={item} />
                    {/* {item.tasks.map((task, index) => (
                      <TodoItem key={index} task={task} />
                    ))} */}
                  </View>
                )
              );
            }}
          />
        ) : (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <Image
              style={{ height: 200, width: 200, marginBottom: 30 }}
              source={noTask}
            />
          </View>
        )}
      </View>

      <View>
        <AddBtn isActive={isActive} />
      </View>

      <Modal transparent={true} visible={categorieModal} animationType="fade">
        <MoreModal setCategorieModal={setCategorieModal} />
      </Modal>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  headerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  moreIcon: {
    marginRight: 5,
    padding: 8,
    borderRadius: 50,
  },
  categoriesSection: {
    flex: 1,
  },
  categoriesWrapper: {
    borderRadius: 20,
    padding: 5,
    paddingHorizontal: 15,
  },
  todoHeaderText: {
    fontFamily: 'Inter-Bold',
    color: '#494d4e',
    fontSize: 16,
    paddingLeft: 15,
    marginTop: 10,
    marginBottom: 12,
  },
  // addBtn: {
  //   position: 'absolute',
  //   right: 20,
  //   bottom: 96,
  //   backgroundColor: '#7dabf6',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   padding: 15,
  //   borderRadius: 50,
  // },
  textInput: {
    padding: 14,
    paddingBottom: 30,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    backgroundColor: '#fff',
    elevation: 10,
  },
  input: {
    backgroundColor: '#f2f5f7',
    padding: 14,
    color: '#000',
    borderRadius: 10,
  },
});

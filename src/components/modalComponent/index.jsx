import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  Pressable,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Modal } from 'react-native';
import { TextInput } from 'react-native';
import { useSelector } from 'react-redux';

const ModalComponent = ({
  visible,
  setVisible,
  modalHeaderName,
  handleAddCategorie,
  handleUpdateCategorie,
  handleDeleteCategorie,
  isEdit,
  setIsEdit,
  isDelete,
  setIsDelete,
  selectedCategorie,
  setSelectedCategorie = () => {},
  setNames = () => {},
}) => {
  const [input, setInput] = useState('');

  useEffect(() => {
    if (isEdit && selectedCategorie) {
      setInput(selectedCategorie.name);
    } else {
      setInput('');
    }
  }, [selectedCategorie, isEdit]);

  return (
    <Modal transparent={true} visible={visible} animationType="fade">
      <Pressable
        style={styles.modalView}
        onPress={() => {
          setInput(''), setVisible(false);
        }}
      >
        <View style={styles.modalStyle}>
          <Text style={styles.title}>{modalHeaderName}</Text>
          {isDelete && (
            <Text style={{ marginTop: 10, color: '#7f8b99', fontSize: 16 }}>
              All tasks in this category will be {'\n'}deleted
            </Text>
          )}
          {!isDelete && (
            <View>
              <TextInput
                style={styles.textInput}
                value={input}
                onChangeText={text => setInput(text)}
                maxLength={50}
                multiline={true}
                placeholder="input here."
                placeholderTextColor="#7f8b99"
              />
              <Text style={styles.counter}>
                {input.length > 0 && input.length < 10
                  ? `0${input.length}`
                  : input.length}
                /50
              </Text>
            </View>
          )}

          {/* for edit */}

          {isEdit && !isDelete && (
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 10,
                }}
              >
                <Text style={{ fontFamily: 'Inter-Bold' }}>Category color</Text>
                <Text style={{ color: '#494d4e' }}>Default</Text>
              </View>
              <Text style={{ color: '#7f8b99', fontSize: 12, marginTop: 2 }}>
                The color will be displyed in the calendar interface
              </Text>
            </View>
          )}

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-end',
              gap: 20,
              marginTop: 20,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => {
                setVisible(false), setInput(''), setIsEdit(false), setIsDelete(false);
              }}
            >
              <Text style={{ color: '#a4bff1', fontWeight: '600' }}>
                CANCEL
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => {
                if (isDelete) {
                  handleDeleteCategorie(selectedCategorie.name);
                  setIsDelete(false)
                  setVisible(false)
                } else {
                  input
                    ? (isEdit
                        ? handleUpdateCategorie({ selectedCategorie, input })
                        : handleAddCategorie(input),
                      setInput(''),
                      setVisible(false),
                      setIsEdit(false),
                      setSelectedCategorie(input),
                      setNames(input))
                    : ToastAndroid.show(
                        'Please input task',
                        ToastAndroid.SHORT,
                      );
                }
              }}
            >
              <Text style={{ color: '#4b7fd9', fontWeight: '600' }}>
                {!isDelete ? 'SAVE' : 'DELETE'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default ModalComponent;

const styles = StyleSheet.create({
  modalView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 20,
  },
  modalStyle: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    elevation: 10,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
  },
  textInput: {
    color: '#000',
    backgroundColor: '#f3f4f6',
    padding: 10,
    paddingBottom: 45,
    borderRadius: 10,
    marginTop: 20,
    flexWrap: 'wrap',
  },
  counter: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    color: '#7f8b99',
    fontSize: 12,
  },
});

import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

const ModalComponent = ({ visible, handleDelete, setShowModal, modalText }) => {
  return (
    <View style={{ flex: 1 }}>
      <Modal transparent={true} visible={visible}>
        <View style={styles.modalView}>
          <View style={styles.modal}>
            <TouchableOpacity
              style={styles.closeBtn}
              activeOpacity={0.5}
              onPress={() => setShowModal(false)}
            >
              <EvilIcons name="close" size={20} />
            </TouchableOpacity>
            <Text style={styles.modalHeader}>Are You Sure!!</Text>
            <Text style={{ marginTop: 10 }}>{modalText}</Text>
            <TouchableOpacity
              style={styles.btn}
              activeOpacity={0.5}
              onPress={() => handleDelete()}
            >
              <Text>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ModalComponent;

const styles = StyleSheet.create({
  modalView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalHeader: {
    fontSize: 15,
    fontWeight: 600,
  },
  modal: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 50,
    borderRadius: 15,
    elevation: 5,
  },
  btn: {
    backgroundColor: '#B9D7FF',
    marginTop: 10,
    padding: 12,
    paddingHorizontal: 50,
    borderRadius: 15,
  },
  closeBtn: {
    height: 30,
    width: 30,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#000',
    borderWidth: 0.5,
    borderRadius: 20,
    position: 'absolute',
    right: 0,
    paddingBottom: 3,
    margin: 10,
  },
});

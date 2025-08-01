import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const MoreModal = props => {
  const { setCategorieModal } = props;
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}>
      <Pressable
        style={styles.modalContainer}
        onPress={() => setCategorieModal(false)}
      >
        <View style={styles.modalView}>
          <Pressable
            onPress={() => {
              setCategorieModal(false),
              navigation.navigate('ManageCategorie');
            }}
          >
            <Text>Manage Categories</Text>
          </Pressable>
          <Pressable
            style={{ marginTop: 15 }}
            onPress={() => {
              setCategorieModal(false), 
              navigation.navigate('Search');
            }}
          >
            <Text>Search</Text>
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
};

export default MoreModal;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  modalView: {
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 15,
    marginTop: 50,
    marginRight: 12,
    borderRadius: 12,
    elevation: 5,
  },
});

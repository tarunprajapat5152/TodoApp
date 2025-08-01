import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import TaskOverview from '../../components/taskOverview';
import LineChartt from '../../components/lineChart';
import PieChartt from '../../components/pieChart';

const Mine = () => {
  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={styles.mineHeader}>
        <Image
          style={{ height: 60, width: 60, borderRadius: 30 }}
          source={{
            uri: 'https://i.pinimg.com/474x/e6/e4/df/e6e4df26ba752161b9fc6a17321fa286.jpg?nii=t',
          }}
        />
        <View style={{ marginLeft: 15 }}>
          <Text style={{ fontSize: 16, color: '#444a4a' }}>
            Kept to your plan for 4 days!
          </Text>
          <Text
            style={{
              marginTop: 2,
              color: '#7f8b99',
              fontFamily: 'Inter-Regular',
            }}
          >
            Click to login
          </Text>
        </View>
      </View>
      <View style={{ marginTop: 15, paddingHorizontal: 15 }}>
        <Text style={styles.textheader}>Task Overview</Text>
        <View style={styles.taskOverview}>
          <TaskOverview count="0" title="Completed Tasks" />
          <TaskOverview count="1" title="PendingTasks" />
        </View>
      </View>
      <View>
        <LineChartt />
      </View>
      <View>
        <PieChartt/>
      </View>
    </ScrollView>
  );
};

export default Mine;

const styles = StyleSheet.create({
  mineHeader: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  textheader: {
    fontSize: 18,
    color: '#444a4a',
    fontFamily: 'Inter-Bold',
  },
  taskOverview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
});

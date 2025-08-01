import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-svg-charts';
import { Circle, G } from 'react-native-svg';

const screenWidth = Dimensions.get('window').width;

const PieChartt = () => {
  const data = [
    {
      key: 1,
      value: 1,
      svg: { fill: '#3d7dff' }, // Blue color
      arc: { outerRadius: '100%', innerRadius: '70%' }, // Donut
      label: 'No Category',
    },
  ];

  // Optional: For inner circle
  const Labels = () => (
    <G key="center">
      <Circle cx="50%" cy="50%" r="30" fill="white" />
    </G>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pending Tasks in Categories</Text>
      <PieChart
        style={{ height: 180, width: screenWidth - 40 }}
        data={data}
        outerRadius={'100%'}
        innerRadius={'70%'}
      >
        <Labels />
      </PieChart>

      {/* Legend */}
      <View style={styles.legendRow}>
        <View style={[styles.legendBox, { backgroundColor: '#3d7dff' }]} />
        <Text style={styles.legendText}>No Category</Text>
        <Text style={styles.countText}>1</Text>
      </View>
    </View>
  );
};

export default PieChartt;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0f6fc',
    padding: 20,
    borderRadius: 12,
    margin: 16,
  },
  heading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  countText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
});

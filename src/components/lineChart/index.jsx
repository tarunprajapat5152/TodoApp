// lineChart.js
import React from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const data = {
  labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  datasets: [
    {
      data: [2, 4, 6, 8, 2, 2, 2],
    },
  ],
};

const LineChartt = () => {
  const isEmpty = data.datasets[0].data.every(val => val === 0);

  return (
    <View style={styles.container}>
      <View style={styles.chartWrapper}>
      <Text style={styles.heading}>Completion of Daily Tasks</Text>
        <BarChart
          data={data}
          width={screenWidth - 40}
          height={180}
          fromZero={true}
          chartConfig={{
            backgroundGradientFrom: '#e3f2fd',
            backgroundGradientTo: '#e3f2fd',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
            labelColor: () => '#777',
            propsForLabels: {
              fontSize: 12,
            },
            barPercentage: 0.5,
          }}
          style={styles.chartStyle}
          withInnerLines={false}
          withHorizontalLabels={true}
          showBarTops={true}
          yAxisInterval={2}
          segments={4}
        />
        {isEmpty && <Text style={styles.noData}>No task data</Text>}
      </View>
    </View>
  );
};

export default LineChartt;

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    paddingHorizontal: 15,
  },
  heading: {
    color: '#7f8b99',
    marginTop: 10,
    marginBottom: 18,
    marginLeft: 45
  },
  chartWrapper: {
    position: 'relative',
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
    paddingVertical: 10,
  },
  noData: {
    position: 'absolute',
    top: '45%',
    left: '35%',
    fontSize: 14,
    color: '#999',
  },
});

import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const TaskOverview = ({count, title}) => {
  return (
    <View style={styles.component}>
      <Text style={styles.text}>{count}</Text>
      <Text style={{marginTop: 10, color: '#7f8b99'}}>{title}</Text>
    </View>
  )
}

export default TaskOverview

const styles = StyleSheet.create({
    component: {
        flex: 1,
        paddingVertical: 18,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor: '#dde4eeef'
    },
    text: {
        fontSize: 20,
        fontFamily: 'Inter-Bold'
    }
})
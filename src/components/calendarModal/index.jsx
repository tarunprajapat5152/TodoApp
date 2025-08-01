import { View, Text, Modal, StyleSheet, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Calendar } from 'react-native-calendars';
import LeftIcon from 'react-native-vector-icons/FontAwesome';
import RightIcon from 'react-native-vector-icons/FontAwesome';
import OptionBtn from '../calendarOptionBtn';
import TimeIcon from 'react-native-vector-icons/Ionicons';
import ReminderIcon from 'react-native-vector-icons/FontAwesome5';
import RepeatIcon from 'react-native-vector-icons/MaterialIcons';
import IconComponent from '../icon';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const CalendarModal = ({ setShowCalendarModal }) => {
  const [today, setToday] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [selected, setSelected] = useState('Today');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);


  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date) => {
    console.warn("A date has been picked: ", date);
    hideDatePicker();
  };

  const options = [
    'No Date',
    'Today',
    'Tomorrow',
    '3 Days Later',
    'This Sunday',
  ];

  const reminderList = [
    {
      icon: TimeIcon,
      iconName: 'time',
      title: 'Time',
      status: 'No',
    },
    {
      icon: ReminderIcon,
      iconName: 'bell',
      title: 'Reminder',
      status: 'No',
    },
    {
      icon: RepeatIcon,
      iconName: 'repeat',
      title: 'Repeat',
      status: 'No',
    },
  ];

  const handleMonths = direction => {
    const date = new Date(currentDate);
    if (direction === 'prev') {
      console.log(date.getMonth);
      date.setMonth(date.getMonth() - 1);
    } else {
      date.setMonth(date.getMonth() + 1);
    }
    const newDateString = date.toISOString().split('T')[0];
    setCurrentDate(newDateString);
    const newMonth = newDateString.split('-').splice(0, 2).join('-');
    const todayMonth = today.split('-').splice(0, 2).join('-');

    if (todayMonth === newMonth) {
      setCurrentDate(today);
    }
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setCurrentDate(today);
    setToday(today);
  }, []);

  return (
    <View>
      <Modal transparent={true} animationType='fade'>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            paddingHorizontal: 30,
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
        >
          <View
            style={{
              backgroundColor: '#fff',
              padding: 10,
              elevation: 5,
              borderRadius: 10,
            }}
          >
            <Calendar
              key={currentDate}
              current={currentDate}
              hideArrows={true}
              theme={{
                textDayHeaderFontSize: 14,
                textDayHeaderFontWeight: '700',
                textDayFontWeight: '500',
                textSectionTitleColor: '#444a4a',
              }}
              renderHeader={date => (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 20,
                  }}
                >
                  <Pressable onPress={() => handleMonths('prev')}>
                    <LeftIcon
                      style={{ padding: 10 }}
                      name="caret-left"
                      color="#7f8b99"
                      size={20}
                    />
                  </Pressable>
                  <View style={{ flexDirection: 'row', gap: 5 }}>
                    <Text style={{ fontSize: 16, fontFamily: 'Inter-Medium' }}>
                      {date.toString('MMMM')}
                    </Text>
                    <Text style={{ fontSize: 16, fontFamily: 'Inter-Medium' }}>
                      {date.toString('yyyy')}
                    </Text>
                  </View>
                  <Pressable onPress={() => handleMonths('next')}>
                    <RightIcon
                      style={{ padding: 10 }}
                      name="caret-right"
                      color="#7f8b99"
                      size={20}
                    />
                  </Pressable>
                </View>
              )}
              dayComponent={({ date, state }) => {
                const isSlected = date.dateString === currentDate;
                return (
                  <Pressable
                    onPress={() => {
                      setCurrentDate(date.dateString);
                    }}
                  >
                    <View
                      style={[
                        styles.dayText,
                        {
                          borderRadius: isSlected ? 20 : 0,
                          backgroundColor: isSlected
                            ? '#7dabf6'
                            : 'transparent',
                        },
                      ]}
                    >
                      <Text
                        style={{
                          fontWeight: '600',
                          color:
                            state === 'disabled'
                              ? 'gray'
                              : isSlected
                              ? '#fff'
                              : 'black',
                        }}
                      >
                        {date.day}
                      </Text>
                    </View>
                  </Pressable>
                );
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 15,
                marginTop: 15,
              }}
            >
              {options.length &&
                options.map((title, key) => (
                  <Pressable key={key} onPress={() => setSelected(title)}>
                    <OptionBtn title={title} selected={selected} />
                  </Pressable>
                ))}
            </View>

            <View style={{ marginTop: 15 }}>
              {reminderList.map((data, key) => (
                <Pressable
                  key={key}
                  style={styles.styleList}
                  onPress={() => {
                    showDatePicker();
                    console.log("click")
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: 15,
                      marginVertical: 15,
                    }}
                  >
                    <IconComponent
                      Icon={data.icon}
                      iconName={data.iconName}
                      color="#7f8b99"
                      size={20}
                    />
                    <Text>{data.title}</Text>
                  </View>
                  <Text>{data.status}</Text>
                </Pressable>
              ))}
            </View>

            <View
              style={{
                flexDirection: 'row',
                margin: 10,
                marginTop: 25,
                justifyContent: 'flex-end',
                gap: 15,
              }}
            >
              <Pressable onPress={() => setShowCalendarModal(false)}>
                <Text
                  style={[
                    styles.modalHandleText,
                    {
                      color: '#a4bff1',
                    },
                  ]}
                >
                  CANCEL
                </Text>
              </Pressable>
              <Pressable>
                <Text
                  style={[
                    styles.modalHandleText,
                    {
                      color: '#4b7fd9',
                    },
                  ]}
                >
                  DONE
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
       <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode='time'
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
          isDarkModeEnabled={true}
       />
      </Modal>
    </View>
  );
};

export default CalendarModal;

const styles = StyleSheet.create({
  dayText: {
    height: 30,
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHandleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
  },
  styleList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#f2f5f7',
    borderBottomWidth: 1,
  },
});

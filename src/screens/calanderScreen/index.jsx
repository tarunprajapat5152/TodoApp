import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ImageBackground,
  StatusBar,
  Animated,
  TouchableHighlight,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import LeftIcon from 'react-native-vector-icons/FontAwesome';
import RightIcon from 'react-native-vector-icons/FontAwesome';
import AngleIcon from 'react-native-vector-icons/FontAwesome';
import { calendar } from '../../assets/constant/Image';
import AddBtn from '../../components/addBtn';

const Calender = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const [currentMonth, setCurrentMonth] = useState('');

  const handleText = currentDate.split('-');
  const matchMonth = handleText.slice(0, 2).join('-');

  const dayAnim = useRef(new Animated.Value(1)).current;

  const handleMonth = direction => {

    // convert currentDate string to date Object for access date method

    const date = new Date(currentDate);
    if (direction === 'prev') {
      date.setMonth(date.getMonth() - 1);
    } else {
      date.setMonth(date.getMonth() + 1);
    }
    const newMonth = date.toISOString().split('T')[0];
    setCurrentDate(newMonth);
  };

  const toogleCalendar = () => {
    Animated.spring(dayAnim, {
      toValue: showCalendar ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setShowCalendar(!showCalendar);
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const formate = today.split('-');
    const formated = formate.slice(0, 2).join('-');
    setCurrentDate(today);
    setCurrentMonth(formated);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Animated.View
        style={{
          overflow: 'hidden',
          height: dayAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [100, 370],
          }),
        }}
      >
        <ImageBackground source={calendar} resizeMode="cover">
          <Calendar
            style={styles.calendar}
            current={currentDate}
            key={currentDate}
            hideArrows={true}
            theme={{
              calendarBackground: 'transparent',
              textSectionTitleColor: '#444a4a',
              textDayHeaderFontSize: 15,
              textDayHeaderFontWeight: '700'
            }}
            renderHeader={date => (
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}
                >
                  <Pressable onPress={() => handleMonth('prev')}>
                    <LeftIcon
                      style={{ padding: 10 }}
                      name="caret-left"
                      color="#7f8b99"
                      size={20}
                    />
                  </Pressable>
                  <Text
                    style={[
                      console.log("----", currentMonth, matchMonth),
                      styles.text,
                      {
                        color: currentMonth === matchMonth ? '#000' : '#7f8b99',
                      },
                    ]}
                  >
                    {date.toString('MMMM')}
                  </Text>
                  <Text style={styles.text}>{date.toString('yyyy')}</Text>
                  <Pressable onPress={() => handleMonth('next')}>
                    <RightIcon
                      style={{ padding: 10 }}
                      name="caret-right"
                      color="#7f8b99"
                      size={20}
                    />
                  </Pressable>
                </View>
                <TouchableHighlight
                  style={{
                    height: 40,
                    width: 40,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 50,
                  }}
                  underlayColor="#ccc"
                  delayPressIn={1000}
                  delayPressOut={400}
                  onPress={toogleCalendar}
                >
                  {showCalendar ? (
                    <AngleIcon name="angle-down" color="#7f8b99" size={30} />
                  ) : (
                    <AngleIcon name="angle-up" color="#7f8b99" size={30} />
                  )}
                </TouchableHighlight>
              </View>
            )}
            dayComponent={({ date, state }) => {
              if (showCalendar) return null;
              const isSelected = date.dateString === currentDate;
              console.log(date.dateString)
              return (
                <Pressable onPress={() => setCurrentDate(date.dateString)}>
                  {
                    <View
                      style={[
                        styles.dayStyle,
                        {
                          backgroundColor: isSelected
                            ? '#7dabf6'
                            : 'transparent',
                        },
                      ]}
                    >
                      {
                        <Text
                          style={{
                            fontWeight: '600',
                            textAlign: 'center',
                            color:
                              state === 'disabled'
                                ? 'gray'
                                : isSelected
                                ? '#fff'
                                : 'black',
                          }}
                        >
                          {date.day}
                        </Text>
                      }
                    </View>
                  }
                </Pressable>
              );
            }}
          />
        </ImageBackground>
      </Animated.View>
      <View style={styles.addTaskText}>
        <Text style={{ fontSize: 16, color: '#444a4a' }}>
          No task for the day.
        </Text>
        <Text style={{ fontSize: 16, marginBottom: 50, color: '#444a4a' }}>
          Click "+" to create your tasks.
        </Text>
      </View>
      <View>
        <AddBtn />
      </View>
    </View>
  );
};

export default Calender;

const styles = StyleSheet.create({
  calendar: {
    // flex: 1,
    backgroundColor: 'transparent',
  },
  dayStyle: {
    height: 35,
    width: 35,
    justifyContent: 'center',
    borderRadius: 50,
  },
  text: {
    fontSize: 18,
    textTransform: 'uppercase',
  },
  addTaskText: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

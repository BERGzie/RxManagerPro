import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform, UIManager, ScrollView } from 'react-native';
import React, { useState, useRef } from 'react';


if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const COLLAPSED_HEIGHT = 324;
const EXPANDED_HEIGHT = 540;

const WNCard = ({ title, date, version, body, expanded, onToggle }) => {
  const animatedHeight = useRef(new Animated.Value(COLLAPSED_HEIGHT)).current;

  React.useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: expanded ? EXPANDED_HEIGHT : COLLAPSED_HEIGHT,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [expanded]);

  const displayBody = expanded
    ? body
    : body.length > 155
      ? body.substring(0, 155).trim() + '...'
      : body;

  return (
    <TouchableOpacity onPress={onToggle} activeOpacity={0.9}>
      <Animated.View style={[styles.container, { height: animatedHeight }]}>
        <View style={styles.innerContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.title}>{title}</Text>
          </View>
          <Text style={[styles.content, { fontSize: 17 }]}>{version}</Text>
          <Text style={[styles.content, { fontSize: 17 }]}>{date}</Text>
 <Text style={[styles.content, { marginTop: 10 }]}>{displayBody}</Text>


        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 332,
    borderRadius: 45,
    marginVertical: 15,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  title: {
    fontSize: 22,
    width: 220,
    fontFamily: 'Poppins-Medium',
  },
  innerContainer: {
    margin: 24,
  },
  content: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
    color: '#697989',
    lineHeight: 25,
    letterSpacing: 0.5,
  },

  scrollBody: {
    maxHeight: 370, 
    marginTop: 10,
  },

});

export default WNCard;

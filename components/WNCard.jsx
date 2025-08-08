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

  // Handle body as array or string for backward compatibility
  const bodyArray = Array.isArray(body) ? body : [body];
  
  // For collapsed state, show only first 2 items or truncate if it's a string
  const displayBodyArray = expanded 
    ? bodyArray 
    : Array.isArray(body) 
      ? bodyArray.slice(0, 2)
      : [bodyArray[0].substring(0, 155).trim() + '...'];

  return (
    <TouchableOpacity onPress={onToggle} activeOpacity={0.9}>
      <Animated.View style={[styles.container, { height: animatedHeight }]}>
        <View style={styles.innerContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.title}>{title}</Text>
          </View>
          <Text style={[styles.content, { fontSize: 17 }]}>{version}</Text>
          <Text style={[styles.content, { fontSize: 17 }]}>{date}</Text>
          
          <View style={styles.bodyContainer}>
            {displayBodyArray.map((item, index) => (
              <View key={index} style={styles.bulletPoint}>
                <Text style={styles.bullet}>•</Text>
                <Text style={[styles.content, { marginTop: 0, flex: 1 }]}>{item}</Text>
              </View>
            ))}
            {!expanded && Array.isArray(body) && body.length > 2 && (
              <Text style={[styles.content, { fontStyle: 'italic', marginTop: 5 }]}>
                Tap to see more...
              </Text>
            )}
          </View>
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

  bodyContainer: {
    marginTop: 10,
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 18,
    marginRight: 8,
    color: '#697989',
  },

});

export default WNCard;

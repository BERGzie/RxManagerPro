import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView
} from 'react-native';
import AdjustmentTableRow from '../../components/AdjustmentTableRow';

const adjustments = [
  {
    id: 'ADJ-2024-001',
    date: '15/07/2024',
    action: 'Deduct',
    status: 'Completed',
    comments: 'Water damage in store room',
    createdBy: 'Alice wonderland',
  },
  {
    id: 'ADJ-2024-002',
    date: '15/07/2024',
    action: 'Deduct',
    status: 'Completed',
    comments: 'Expired stock removal',
    createdBy: 'Bob Pharmacist',
  },
  {
    id: 'ADJ-2024-003',
    date: '15/07/2024',
    action: 'Deduct',
    status: 'Completed',
    comments: 'Expired stock removal',
    createdBy: 'Bob Pharmacist',
  },
];

const AdjustmentTable = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  
  const handleCheckboxPress = (itemId) => {
    setSelectedItems(prev => {
      if (prev.includes(itemId)) {
        return prev.filter(id => id !== itemId);
      } else {
        return [...prev, itemId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedItems.length === adjustments.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(adjustments.map(item => item.id));
    }
  };

  const allSelected = selectedItems.length === adjustments.length && adjustments.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>

      <ScrollView horizontal showsHorizontalScrollIndicator={true}>
        <View style={styles.container}>
          {/* Header */}
          <AdjustmentTableRow 
            isHeader={true} 
            allSelected={allSelected}
            onSelectAll={handleSelectAll}
          />

          {/* Rows */}
          {adjustments.map((item, index) => (
            <AdjustmentTableRow 
              key={item.id} 
              item={item} 
              index={index}
              isSelected={selectedItems.includes(item.id)}
              onCheckboxPress={handleCheckboxPress}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {

  },
  header: {
    height: 63,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#3899FA',
  },
  container: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#CBCBCB',

  },
});

export default AdjustmentTable;


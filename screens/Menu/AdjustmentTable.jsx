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



      <View style={{ flexDirection: 'row', marginHorizontal: 16, marginTop: 15, alignItems: 'center', justifyContent: 'space-between',
      }}>

        <Text style={styles.statusText}>{selectedItems.length} of {adjustments.length} row(s) selected</Text>

        <View style={{   flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',}}>

          <TouchableOpacity style={styles.paginationButton}>
            <Text style={styles.paginationButtonText}>Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.paginationButton, { marginLeft: 8 }]}>
            <Text style={styles.paginationButtonText}>Next</Text>
          </TouchableOpacity>

        </View>
      </View>



      <ScrollView horizontal showsHorizontalScrollIndicator={true}>
        <View style={styles.container}>
    
          <AdjustmentTableRow
            isHeader={true}
            allSelected={allSelected}
            onSelectAll={handleSelectAll}
          />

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


  statusText: {
    color: '#6b7280',
    fontSize: 13,
    fontFamily: 'Inter_18pt-Medium',
 
  },
  paginationButton: {
  
    borderColor: '#d1d5db',
    borderWidth: 1,
    borderRadius: 8,
    height: 26,
    width: 69,
   

  },

    paginationButtonText: {
    color: '#000000',
    fontFamily: 'Inter_18pt-SemiBold',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 26,

  }
});

export default AdjustmentTable;


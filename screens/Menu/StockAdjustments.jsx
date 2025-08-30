import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react'
import { useState } from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import DateTimePicker from '@react-native-community/datetimepicker';
import AdjustmentTable from './AdjustmentTable'
import BulkActionsPage from './StockAdjustmentButton';

import Feather from 'react-native-vector-icons/Feather';

const StockAdjustments = () => {
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [selectedAction, setSelectedAction] = useState('All Actions');
  const [showActionDropdown, setShowActionDropdown] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const actionOptions = ['All Actions', 'Add', 'Deduct', 'Transfer', 'Adjustment', 'Return', 'Damage'];
  const statusOptions = ['All Status', 'Pending', 'Approved', 'Rejected', 'In Progress', 'Completed', 'Cancelled'];

  const handleFromDateChange = (event, selectedDate) => {
    setShowFromPicker(false);
    if (event.type === 'dismissed') return;
    setFromDate(selectedDate || fromDate);
  };

  const handleToDateChange = (event, selectedDate) => {
    setShowToPicker(false);
    if (event.type === 'dismissed') return;
    setToDate(selectedDate || toDate);
  };


  return (
    <SafeAreaView style={styles.safeArea}>

      <View style={styles.brand}>
        <Text style={{ fontSize: 15, fontFamily: 'Inter_18pt-SemiBold', color: '#3899FA' }}>RxManager Pro</Text>
      </View>

      <ScrollView >

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Stock Adjustments</Text>
          <Text style={styles.headerSubTitle}>View and manage all stock adjustment records.</Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', width: 156, height: 43, backgroundColor: '#369AFC', borderRadius: 8 , justifyContent: 'center', marginVertical: 14,
              shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16.2,
    elevation: 6,}}>
          
            <Feather name="plus-circle" size={16} color="#ffffffff" />
            <Text style={{ marginLeft: 8, fontSize: 14, color: '#ffffffff', fontFamily: 'Inter_18pt-SemiBold' }}>New Adjustment</Text>
          </TouchableOpacity>

        </View>


        <View style={styles.filterContainer}>
          <View style={{ flexDirection: 'row', marginVertical: 10 }}>
            <Icon name="filter-variant" size={24} color="#000000" style={{ marginRight: 8 }} />
            <Text style={styles.placeholderText}>Filter & Search</Text>
          </View>

          <View style={{ flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
            <TextInput
              placeholder="Search by Adj. No., Comments, User..."
              style={{ marginTop: 10, fontSize: 14, color: '#747F8A', fontFamily: 'Inter_18pt-Regular', width: '100%', height: 45, backgroundColor: '#EDF6FF', borderWidth: 1, borderRadius: 13, borderColor: '#CBCBCB', padding: 10, lineHeight: 14, letterSpacing: -0.5, fontWeight: '400' }}
            />

            <View style={styles.dateRangeContainer}>
              <TouchableOpacity
                onPress={() => setShowFromPicker(true)}
                style={styles.dateRangeButton}
              >
                <Text style={styles.dateRangeButtonText}>From: {fromDate.toLocaleDateString()}</Text>
                <Icon name="calendar" size={16} color="#3899FA" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowToPicker(true)}
                style={styles.dateRangeButton}
              >
                <Text style={styles.dateRangeButtonText}>To: {toDate.toLocaleDateString()}</Text>
                <Icon name="calendar" size={16} color="#3899FA" />
              </TouchableOpacity>
            </View>

            {showFromPicker && (
              <DateTimePicker
                value={fromDate}
                mode="date"
                display="default"
                onChange={handleFromDateChange}
              />
            )}

            {showToPicker && (
              <DateTimePicker
                value={toDate}
                mode="date"
                display="default"
                onChange={handleToDateChange}
              />
            )}

            <View style={styles.dropdownContainer}>
              <TouchableOpacity
                onPress={() => setShowActionDropdown(!showActionDropdown)}
                style={styles.dropdownButton}
              >
                <Text style={styles.dropdownButtonText}>{selectedAction}</Text>
                <Icon
                  name={showActionDropdown ? "chevron-up" : "chevron-down"}
                  size={20}
                  color="#747F8A"
                />
              </TouchableOpacity>

              {showActionDropdown && (
                <View style={styles.dropdownList}>
                  {actionOptions.map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedAction(option);
                        setShowActionDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.dropdownContainer2}>
              <TouchableOpacity
                onPress={() => setShowStatusDropdown(!showStatusDropdown)}
                style={styles.dropdownButton}
              >
                <Text style={styles.dropdownButtonText}>{selectedStatus}</Text>
                <Icon
                  name={showStatusDropdown ? "chevron-up" : "chevron-down"}
                  size={20}
                  color="#747F8A"
                />
              </TouchableOpacity>

              {showStatusDropdown && (
                <View style={styles.dropdownList}>
                  {statusOptions.map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedStatus(option);
                        setShowStatusDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
        </View>
        <BulkActionsPage />
        <AdjustmentTable />

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EBF5FF',
    alignItems: 'center',
  },
  header: {
    height: 63,


    marginTop: 15,
    marginBottom: 18,
    marginLeft: 20,
    width: '100%',
  },

  headerTitle: {
    fontSize: 24,
    color: '#000000',
    fontFamily: 'Inter_18pt-SemiBold',
    lineHeight: 28,
    letterSpacing: -0.5,
    paddingBottom: 4,
  },

  headerSubTitle: {
    fontSize: 15,
    fontFamily: 'Inter_18pt-Regular',
    lineHeight: 20,
    letterSpacing: -0.5,

    color: '#747F8A',
  },


  brand: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    width: '100%'
  },

  filterContainer: {
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderColor: '#CBCBCB',
    borderWidth: 1,
    padding: 10,
    width: 380,
    minHeight: 340,
    flexDirection: 'column',
   
    marginTop: 50,
    marginBottom: 20,
  },
  placeholderText: {
    fontSize: 20,
    color: '#333',
    marginRight: 8,
    fontFamily: 'Inter_18pt-Medium',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  dateLabel: {
    fontSize: 16,
    fontFamily: 'Inter_18pt-Regular',
    color: '#333',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#EDF6FF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#CBCBCB',
  },
  dateButtonText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'Inter_18pt-Regular',
    flex: 1,
  },
  dateRangeContainer: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 10,
    gap: 8,
  },
  dateRangeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#EDF6FF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#CBCBCB',
  },
  dateRangeButtonText: {
    fontSize: 12,
    color: '#333',
    fontFamily: 'Inter_18pt-Regular',
    flex: 1,
  },
  dropdownContainer: {
    width: '100%',
    marginTop: 10,
    position: 'relative',
    zIndex: 9999,
  },
  dropdownContainer2: {
    width: '100%',
    marginTop: 10,
    marginBottom: 10,
    position: 'relative',
    zIndex: 9998,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: 45,
    backgroundColor: '#EDF6FF',
    borderWidth: 1,
    borderRadius: 13,
    borderColor: '#CBCBCB',
    paddingHorizontal: 10,
  },
  dropdownButtonText: {
    fontSize: 14,
    color: '#747F8A',
    fontFamily: 'Inter_18pt-Regular',
    flex: 1,
  },
  dropdownList: {
    position: 'absolute',
    top: 47,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBCBCB',
    borderRadius: 13,
    maxHeight: 350,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 10000,
  },
  dropdownItem: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'Inter_18pt-Regular',
  },
});

export default StockAdjustments
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList, Button } from 'react-native';
import { useState, useEffect } from 'react';

import Ionicons from 'react-native-vector-icons/Ionicons';
import Foundation from 'react-native-vector-icons/Foundation';
import Octicons from 'react-native-vector-icons/Octicons';


import { SafeAreaView } from 'react-native-safe-area-context';


function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}


const SearchItem = ({ name, number, onSelect }) => {
  return (
    <TouchableOpacity
      onPress={() => onSelect(name, number)}
      style={styles.searchItem}
    >
      <View style={styles.searchItemContent}>
        <Text style={styles.searchItemName}>{name}</Text>
        <Text style={styles.searchItemNumber}>{number}</Text>
      </View>
    </TouchableOpacity>
  );
};

const MedicineForm = ({ addedMeds, setAddedMeds }) => {
  const [medName, setMedName] = useState('');
  const [medQuantity, setMedQuantity] = useState('');
  const [medPrice, setMedPrice] = useState('');
  const [medExpiry, setMedExpiry] = useState('');
  const [medHSN, setMedHSN] = useState('');
  const [itemGST, setItemGST] = useState('');
  const [itemDiscount, setItemDiscount] = useState('');
  return (
    <View style={[styles.subcont1, { marginTop: 40 }]}>
      <Text style={styles.title}>Add medicine to Invoice</Text>
      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        Search Medicines
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Search Medicines"
        value={medName}
        onChangeText={setMedName}
      />
      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        Quantity
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Quantity"
        value={medQuantity}
        onChangeText={setMedQuantity}
      />
      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        Price
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Price"
        value={medPrice}
        onChangeText={setMedPrice}
      />

      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        Expiry Date
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Expiry Date"
        value={medExpiry}
        onChangeText={setMedExpiry}
      />

      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        HSN Code
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter HSN Code"
        value={medHSN}
        onChangeText={setMedHSN}
      />

      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        GST (%)
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter GST"
        value={itemGST}
        onChangeText={setItemGST}
      />

      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8 }}>
        Discount (%)
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Discount"
        value={itemDiscount}
        onChangeText={setItemDiscount}
      />

      <TouchableOpacity
        style={{ width: 150, height: 40, marginTop: 20, borderRadius: 8, backgroundColor: '#3899FA', color: '#fff', fontFamily: 'Inter_18pt-SemiBold', fontSize: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', alignSelf: 'center' }}

        onPress={() => {
          if (!medName || !medQuantity) return;
          setAddedMeds(prev => [...prev, { name: medName, quantity: medQuantity, price: medPrice, expiry: medExpiry, hsn: medHSN, gst: itemGST, discount: itemDiscount }]);
          setMedName('');
          setMedQuantity('');
          setMedPrice('');
          setMedExpiry('');
          setMedHSN('');
          setItemGST('');
          setItemDiscount('');
        }} >

        <Ionicons name="bag-add" size={20} color="#fff" style={{ marginRight: 10 }} />
        <Text style={{ color: '#fff', fontFamily: 'Inter_18pt-SemiBold', fontSize: 16, textAlign: 'center', lineHeight: 40 }}>Add Item</Text>
      </TouchableOpacity>

    </View>
  );
};

const AddedMeds = ({ addedMeds }) => (
  <View>
    <Text>Medicines in Invoice:</Text>
    {addedMeds.map((med, i) => (
      <Text key={i}>{med.name} - {med.quantity} </Text>
    ))}
  </View>
);

const InvoiceSummary = () => (
  <View style={[styles.subcont1, { marginTop: 40, marginBottom: 40 }]}>
    <Text style={styles.title}>Invoice Summary & Payment</Text>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>

      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8, color: "#747F8A" }}>
        Subtotal:
      </Text>
      <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8, color: "#747F8A" }}>
        Total GST:
      </Text>
    </View>

    <Text style={{fontFamily: 'Inter_18pt-Regular', fontSize: 14, marginTop: 8, color: "#fc2a13ff"}}> Waved Off (Items): </Text>

    <View style={{ marginTop: 20}}>
      <Text style= {[styles.title, {fontSize:18}]}>Invoice Discount (%)</Text>

      <TextInput style={styles.input} placeholder="Enter Discount on Invoice" />
        <Text style={{ fontFamily: 'Inter_18pt-SemiBold', fontSize: 14, marginTop: 8, color: "#747F8A" }}>
        Discount Amount: 
      </Text>
      <Text style= {[styles.title, {fontSize:18, marginTop: 10}]}>Payment Mode*</Text>

      <TextInput style={styles.input} placeholder="Enter Discount on Invoice" />
     
      <Text style= {[styles.title, {fontSize:18, marginTop: 10}]}>Remarks (Optional)</Text>

      <TextInput style={[styles.input, {height: 80}]} placeholder="Short note for this invoice(max250 character)" />
     
      <Text style={{ fontFamily: 'Inter_18pt-SemiBold', fontSize: 14, marginTop: 18, color: "#747F8A" }}>
        Net Taxable:
      </Text>

       <Text style={{ fontFamily: 'Inter_18pt-SemiBold', fontSize: 14, marginTop: 8, color: "#747F8A" }}>
        Round Off:
      </Text>

       <Text style={{ fontFamily: 'Inter_18pt-SemiBold', fontSize: 16, marginTop: 8,  }}>
        Grand Total:
      </Text>

      <TouchableOpacity
        style={{ width: 220, height: 40, marginTop: 20, borderRadius: 20, backgroundColor: '#EBF5FF', fontFamily: 'Inter_18pt-SemiBold', fontSize: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', alignSelf: 'center' }} >

        <Ionicons name="refresh" size={20} color="#000000ff" style={{ marginRight: 10 }} />
        <Text style={{  fontFamily: 'Inter_18pt-SemiBold', fontSize: 16, textAlign: 'center', lineHeight: 40 }}>Reset Form </Text>
      </TouchableOpacity>


      <TouchableOpacity
        style={{ width: 220, height: 40, marginTop: 20, borderRadius: 20, backgroundColor: '#3799F9', color: '#fff', fontFamily: 'Inter_18pt-SemiBold', fontSize: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', alignSelf: 'center' }} >

        <Ionicons name="card" size={20} color="#fff" style={{ marginRight: 10 }} />
        <Text style={{ color: '#fff', fontFamily: 'Inter_18pt-SemiBold', fontSize: 16, textAlign: 'center', lineHeight: 40 }}>Pay & Submit Invoice </Text>
      </TouchableOpacity>

    </View>

  </View>
);


export default function Sales() {
  const [addPatientActive, setAddPatientActive] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientNumber, setPatientNumber] = useState('');
  const [searchText, setSearchText] = useState('');
  const debouncedSearch = useDebounce(searchText, 500);
  const [results, setResults] = useState([]);

  const [addedMeds, setAddedMeds] = useState([]);

  useEffect(() => {
    if (!debouncedSearch) {
      setResults([]);
      return;
    }
    const fetchResults = async () => {
      try {
        const response = await fetch("http://192.168.10.2:5000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: debouncedSearch }),
        });
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    };
    fetchResults();
  }, [debouncedSearch]);


  const sections = [
    { id: "actions" },
    { id: "form" },
    { id: "medicine-form" },
    { id: "summary" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollContent}
        ListHeaderComponent={
          <>

            <View style={styles.brand}>
              <Text style={{ fontSize: 15, fontFamily: 'Inter_18pt-SemiBold', color: '#3899FA' }}>
                RxManager Pro
              </Text>
            </View>
            <Text style={styles.subtitle}>
              Create and Manage new sales transactions
            </Text>
          </>
        }
        renderItem={({ item }) => {
          if (item.id === "actions") {
            return (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 16 }}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="print-outline" size={20} color="#000" style={{ marginRight: 2 }} />
                  <Text style={styles.actionButtonText}> Print Invoice </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Foundation name="page-export" size={20} color="#3c3c3c" style={{ marginRight: 2 }} />
                  <Text style={styles.actionButtonText}> Export Invoice </Text>
                </TouchableOpacity>
              </View>
            );
          }

          if (item.id === "form") {
            return (
              <>
                <Text style={styles.title}>New Sale Invoice</Text>
                <View style={styles.subcont1}>
                  <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 24 }}>Customer Details</Text>
                  <Text style={{ fontFamily: 'Inter_18pt-Regular', fontSize: 12, color: '#777B7E', marginTop: 4 }}>
                    Search Patients
                  </Text>


                  <View style={{ alignItems: 'center', marginVertical: 10 }}>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: 257,
                      height: 40,
                      backgroundColor: '#EDF6FF',
                      borderWidth: 1,
                      borderRadius: 13,
                      borderColor: '#CBCBCB',
                      paddingHorizontal: 10,
                    }}>
                      <Ionicons name="search" size={18} color="#747F8A" />
                      <TextInput
                        placeholder="Search By Name or Mobile"
                        value={searchText}
                        onChangeText={setSearchText}
                        placeholderTextColor={'#4E5A65'}
                        style={{
                          flex: 1,
                          fontSize: 14,
                          color: '#000',
                          fontFamily: 'Inter_18pt-Regular',
                          paddingVertical: 0,
                        }}
                      />
                    </View>

                    {results.length > 0 && searchText.trim().length > 0 && (
                      <View style={styles.searchResultsOverlay}>
                        <FlatList
                          data={results}
                          keyExtractor={(item, index) => index.toString()}
                          renderItem={({ item }) => (
                            <SearchItem
                              name={item.name}
                              number={item.phone}
                              onSelect={(name, number) => {
                                setPatientName(name);
                                setPatientNumber(number);
                                setSearchText("");
                                setResults([]);
                                setAddPatientActive(false);
                              }}
                            />
                          )}
                          style={styles.searchResultsList}
                          showsVerticalScrollIndicator={false}
                        />

                      </View>
                    )}


                    <TouchableOpacity
                      onPress={() => setAddPatientActive(prev => !prev)}
                      style={[{
                        marginTop: 16,
                        fontSize: 14,
                        width: 173,
                        height: 30,
                        borderWidth: 1,
                        borderRadius: 13,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#EDF6FF',
                      }, { borderColor: addPatientActive ? '#1c8dff' : '#CBCBCB' }]}
                    >
                      <Octicons name="person-add" size={17} color="#747F8A" style={{ marginRight: 2 }} />
                      <Text style={{ fontSize: 15, fontFamily: 'Inter_18pt-Regular', color: '#4E5A65' }}>
                        Add new patient
                      </Text>
                    </TouchableOpacity>

                    <View style={{ width: 300, height: 0, marginTop: 22, borderColor: '#B6DDFC', borderWidth: 0.75 }} />
                  </View>


                  <Text style={{ fontSize: 20, color: '#0D1C1C', fontFamily: 'Inter_18pt-Medium' }}>
                    Patient Name
                  </Text>
                  <TextInput
                    placeholder="Enter patient name"
                    placeholderTextColor={'#4E5A65'}
                    value={patientName}
                    onChangeText={setPatientName}
                    editable={addPatientActive}
                    style={{
                      marginTop: 8,
                      fontSize: 14,
                      lineHeight: 20,
                      color: '#000',
                      fontFamily: 'Inter_18pt-Regular',
                      width: 257,
                      height: 40,
                      backgroundColor: '#EDF6FF',
                      borderWidth: 1,
                      borderRadius: 13,
                      borderColor: '#CBCBCB',
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                    }}
                  />

                  <Text style={{ fontSize: 20, color: '#000', fontFamily: 'Inter_18pt-Medium', marginTop: 10 }}>
                    Patient Number
                  </Text>
                  <TextInput
                    placeholder="Enter 10-digit mobile"
                    placeholderTextColor={'#4E5A65'}
                    keyboardType="numeric"
                    value={patientNumber}
                    editable={addPatientActive}
                    onChangeText={setPatientNumber}
                    style={styles.input}
                  />

                </View>
              </>
            );
          }

          if (item.id === "medicine-form") {
            return (
              <>

                <MedicineForm addedMeds={addedMeds} setAddedMeds={setAddedMeds} />
                <AddedMeds addedMeds={addedMeds} />

              </>
            )
          }

          if (item.id === "summary") {
            return (
              <>

                <InvoiceSummary />
              </>

            )
          }

          return null;
        }}
      />
    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#EBF5FF',
    alignItems: 'center',
  },

  brand: {

    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    width: '100%'
  },


  scrollContent: {
    marginHorizontal: 20
  },
  header: {
    marginBottom: 16
  },
  subtitle: {
    fontSize: 15,

    color: '#747474',
    fontFamily: 'Inter_18pt-Regular'
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter_24pt-Bold',
    color: '#3E4E5D',

  },

  subcont1: {
    width: 328,

    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16.2,
    elevation: 6,

  },
  actionButton: {
    backgroundColor: '#B6D8FA',
    borderColor: '#85c2ffff',
    borderRadius: 12,
    flexDirection: 'row',
    height: 44,
    width: 142,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 4,
    alignItems: 'center',
    justifyContent: 'center',

  },
  actionButtonText: {
    color: '#000000',

    fontFamily: 'Inter_18pt-Medium',
    fontSize: 16,

  },
  searchResultsOverlay: {
    position: 'absolute',
    top: 40,
    left: 35,
    right: 35,
    zIndex: 1000,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#CBCBCB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    maxHeight: 150,
  },
  searchResultsList: {
    borderRadius: 13,
  },

  input: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: '#000',
    fontFamily: 'Inter_18pt-Regular',
    width: 257,
    height: 40,
    backgroundColor: '#EDF6FF',
    borderWidth: 1,
    borderRadius: 13,
    borderColor: '#CBCBCB',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  searchItem: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  searchItemContent: {
    flexDirection: 'column',
  },
  searchItemName: {
    fontFamily: 'Inter_18pt-Medium',
    fontSize: 14,
    color: '#0D1C1C',
    marginBottom: 2,
  },
  searchItemNumber: {
    fontFamily: 'Inter_18pt-Regular',
    fontSize: 12,
    color: '#747F8A',
  },



});


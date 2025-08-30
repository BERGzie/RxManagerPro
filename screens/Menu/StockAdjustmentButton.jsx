import React from "react";
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import Feather from 'react-native-vector-icons/Feather';
import Foundation from 'react-native-vector-icons/Foundation';
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function BulkActionsPage() {
  return (
    <View style={styles.safeArea}>
      {/* Top Buttons */}
      <View style={{marginHorizontal: 14}}>

        <View style={styles.row}>

          <TouchableOpacity style={styles.actionButton}>
            <Feather name="check-circle" size={18} color="#369AFC" style={{ marginRight: 5 }} />
            <Text style={styles.actionButtonText}> Mark Completed(0)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Foundation name="page-export" size={18} color="#369AFC" style={{ marginRight: 5 }} />
            <Text style={styles.actionButtonText}>Export Selected(0)</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.actionButton, styles.deleteButton, {width: '100%'}]}>
          <MaterialDesignIcons name="delete-outline" size={18} color="#fff" style={{ marginRight: 4 }} />
          <Text style={[styles.actionButtonText, { color: '#fff' }]}>Delete Selected(0)</Text>
        </TouchableOpacity>
  

      {/* Text and View Options */}
      <View style={[styles.row, { marginVertical: 16, }]}>
        <Text style={styles.infoText}>Select rows to add bulk actions :</Text>
        <TouchableOpacity style={styles.viewOptionsButton}>
          <Ionicons name="options-outline" size={18} color="#60a5fa" style={{ marginRight: 4 }} />
          <Text style={styles.viewOptionsText}>View Options</Text>
        </TouchableOpacity>
      </View>

    </View>


    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    marginHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
  
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: '#fff',
 
    borderRadius: 8,
    flexDirection: 'row',
    height: 44,
    width: 164,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16.2,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',

  },
  actionButtonText: {
    color: '#000000',

    fontFamily: 'Inter_18pt-SemiBold',
    fontSize: 13,

  },
  deleteButton: {
    backgroundColor: '#e84242ff',
    borderColor: '#ef4444',
  
  },
  infoText: {
    color: '#000000',
   
      fontFamily: 'Inter_18pt-SemiBold',
    fontSize: 12,

  },
  viewOptionsButton: {
    backgroundColor: '#fff',
    
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
      shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16.2,
    elevation: 6,
    flexDirection: 'row',
  },
  viewOptionsText: {
  color: '#000000',

    fontFamily: 'Inter_18pt-SemiBold',
    fontSize: 13,
  },

});
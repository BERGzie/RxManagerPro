import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const AdjustmentTableRow = ({ item, index, isHeader = false, isSelected = false, onCheckboxPress, allSelected = false, onSelectAll }) => {
    if (isHeader) {
        return (
            <View style={[styles.row, styles.headerRow]}>
                <View style={styles.checkboxColumn}>
                    <TouchableOpacity onPress={onSelectAll} style={styles.checkbox}>
                        <Icon 
                            name={allSelected ? "check-box" : "check-box-outline-blank"} 
                            size={20} 
                            color={allSelected ? "#3899FA" : "#ddd"} 
                        />
                    </TouchableOpacity>
                </View>
                <Text style={[styles.headerText, { flexDirection: 'column', width: 91 }]}>Adj. No <Icon name="swap-vert" size={15} color="#747F8A" /></Text>
                <Text style={[styles.headerText, { flexDirection: 'column', width: 91 }]}>Date</Text>
                <Text style={[styles.headerText, { flexDirection: 'column', width: 65, marginLeft: 12 }]}>Action</Text>
                <Text style={[styles.headerText, { flexDirection: 'column', width: 85, marginLeft: 1 }]}>Status</Text>
                <Text style={[styles.headerText, { flexDirection: 'column', width: 103, marginLeft: 18 }]}>Comments</Text>
                <Text style={[styles.headerText, { flexDirection: 'column', width: 112 }]}>Created By</Text>
            </View>
        );
    }

    return (
        <View key={item.id} style={[styles.row, index % 2 === 0 ? styles.evenRow : styles.oddRow]}>
            <View style={styles.checkboxColumn}>
                <TouchableOpacity onPress={() => onCheckboxPress(item.id)} style={styles.checkbox}>
                    <Icon 
                        name={isSelected ? "check-box" : "check-box-outline-blank"} 
                        size={20} 
                        color={isSelected ? "#3899FA" : "#ddd"} 
                    />
                </TouchableOpacity>
            </View>
            <Text style={styles.cellText}>{item.id}</Text>
            <Text style={styles.cellText}>{item.date}</Text>
            <View style={styles.badgeRed}>
                <Text style={[styles.badgeText, { color: '#C10000' }]}>{item.action}</Text>
            </View>
            <View style={styles.badgeBlue}>
                <Text style={[styles.badgeText, { color: '#003B76' }]}>{item.status}</Text>
            </View>
            <Text style={[styles.cellText, { flexDirection: 'column', width: 103, textAlign: 'left', marginRight: 2 }]}>{item.comments}</Text>
            <Text style={[styles.cellText, { flexDirection: 'column', width: 112 }]}>{item.createdBy}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E3F2FD',
        height: 60,

    },
    headerRow: {
        backgroundColor: '#ffffffff',
    },
    evenRow: {
        backgroundColor: '#f7f7f7ff',
    },
    oddRow: {
        backgroundColor: '#FFFFFF',
    },
    checkboxColumn: {
        width: 40,
        alignItems: 'center',
    },
    headerText: {
        flex: 1,

        marginHorizontal: 20,
        textAlign: 'center',
        width: 91,
        fontFamily: 'Inter_18pt-Regular',
        color: '#747F8A',

    },
    cellText: {
        flex: 1,
        marginHorizontal: 15,
        textAlign: 'center',
        flexDirection: 'column',
        width: 91,
        fontFamily: 'Inter_18pt-Regular',
        color: '#747F8A',
    },

    badgeRed: {
        backgroundColor: '#FFCDD2',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginHorizontal: 5,
        height: 22,
        width: 65,
    },
    badgeBlue: {
        backgroundColor: '#66B3FF',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginHorizontal: 20,
        width: 85,
        height: 22,
    },
    badgeText: {
        color: '#000',
        fontFamily: 'Poppins-Medium',
        fontSize: 12,
        lineHeight: 14,
        letterSpacing: -0.5,
    },
    checkbox: {
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default AdjustmentTableRow;

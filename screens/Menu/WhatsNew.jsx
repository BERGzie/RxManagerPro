import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import WNCard from '../../components/WNCard';

const WhatsNew = () => {
  const [expandedCardId, setExpandedCardId] = useState(null);

  const cards = [
    {
      id: '1',
      title: 'Initial Launch of RxManager Pro!',
      date: 'Released on July 30, 2024',
      version: 'Version 1.0.0 (Beta)',
      body: 'Introducing Smart Inventory Monitoring! Get Real-time Visibility into Fast and slow-moving stock With our new AI analysis tool on the dashboard. And a new WhatsApp integration for instant alerts.Introducing Smart Inventory Monitoring! Get Real-time Visibility into Fast and slow-moving stock With our new AI analysis tool on the dashboard. And a new WhatsApp integration for instant alerts. Get Real-time Visibility into Fast and slow-moving stock With our new AI analysis tool on the dashboard. And a new WhatsApp integration for instant alerts.',
      videoId: 'iUtnZpzkbG8',
    },
    {
      id: '2',
      title: 'AI Powered Inventory Insights',
      date: 'Released on July 15, 2024',
      version: 'Version 0.9.5 (Beta)',
      body: 'Introducing Smart Inventory Monitoring! Get Real-time Visibility into Fast and slow-moving stock With our new AI analysis tool on the dashboard.',
      videoId: 'cEHP_LeBeyQ',
    },
    {
      id: '3',
      title: 'Initial Launch of RxManager Pro!',
      date: 'Released on July 1, 2024',
      version: 'Version 0.9.0 (Beta)',
      body: 'Added granular roles (Admin, Editor, Viewer) for staff members and improved the staff management interface.',
      videoId: 'KaHypeOcui0',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.appName}>RxManager Pro</Text>
        </View>

        <View style={[styles.container, { marginBottom: 10 }]}>
          <Text style={styles.title}>What's New in RXManager Pro</Text>
          <Text style={styles.subTitle}>
            Stay updated with the latest features, improvements, and bug fixes.
          </Text>
        </View>

        <View style={styles.container}>
          {cards.map((card) => (
            <WNCard
              key={card.id}
              {...card}
              expanded={expandedCardId === card.id}
              onToggle={() =>
                setExpandedCardId(expandedCardId === card.id ? null : card.id)
              }
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EBF5FF',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  container: {
    alignItems: 'center',
    marginHorizontal: 20,
    gap: 10,
  },
  header: {
    height: 63,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  appName: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#3899FA',
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins-SemiBold',
    lineHeight: 38,
    letterSpacing: 0.8,
  },
  subTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
    lineHeight: 25,
    letterSpacing: 0.5,
  },
});

export default WhatsNew;

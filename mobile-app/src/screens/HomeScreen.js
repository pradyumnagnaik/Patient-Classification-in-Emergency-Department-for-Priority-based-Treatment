import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();

  const menuItems = [
    {
      title: 'Dataset',
      description: 'View training dataset for patient classification',
      icon: '📊',
      screen: 'Dataset',
    },
    {
      title: 'Classification (NB)',
      description: 'Classify patients using Naive Bayes algorithm',
      icon: '🔬',
      screen: 'ClassificationNB',
    },
    {
      title: 'Classification (RF)',
      description: 'Classify patients using Random Forest algorithm',
      icon: '🌲',
      screen: 'ClassificationRF',
    },
    {
      title: 'Discussion',
      description: 'Voice notes and discussion board',
      icon: '💬',
      screen: 'Discussion',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.marquee}>
          HIGH RISK & LOW RISK PATIENTS CLASSIFICATION USING EFFICIENT SUPERVISED LEARNING ALGORITHMS
        </Text>
      </View>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Welcome to Member Home</Text>
        <Text style={styles.welcomeSubtitle}>
          Hello, {user?.name || 'Member'}!
        </Text>
        <View style={styles.welcomeImageContainer}>
          <Text style={styles.welcomeIcon}>🏥</Text>
          <Text style={styles.welcomeDescription}>
            Patient Classification System for Emergency Department Priority-based Treatment
          </Text>
        </View>
      </View>

      <View style={styles.menuGrid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuCard}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.menuDescription}>{item.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          &copy; All rights reserved. | Medical Data Analysis Prediction
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    backgroundColor: '#1C5E55',
    padding: 12,
    alignItems: 'center',
  },
  marquee: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  welcomeCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C5E55',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  welcomeImageContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  welcomeIcon: {
    fontSize: 60,
    marginBottom: 12,
  },
  welcomeDescription: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 20,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 11,
    color: '#888',
    textAlign: 'center',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
  },
});

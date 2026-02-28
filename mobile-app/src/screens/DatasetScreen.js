import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { DATASET_COLUMNS, DATASET_ROWS } from '../data/sampleDataset';

export default function DatasetScreen() {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (colIndex) => {
    if (sortColumn === colIndex) {
      setSortAsc(!sortAsc);
    } else {
      setSortColumn(colIndex);
      setSortAsc(true);
    }
  };

  const sortedRows = [...DATASET_ROWS].sort((a, b) => {
    if (sortColumn === null) return 0;
    const valA = a[sortColumn];
    const valB = b[sortColumn];
    const numA = parseFloat(valA);
    const numB = parseFloat(valB);
    if (!isNaN(numA) && !isNaN(numB)) {
      return sortAsc ? numA - numB : numB - numA;
    }
    return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
  });

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Datasets</Text>
        <Text style={styles.headerSubtitle}>TrainingDataset.xls</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{DATASET_ROWS.length}</Text>
          <Text style={styles.statLabel}>Total Records</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#d32f2f' }]}>
            {DATASET_ROWS.filter((r) => r[9] === 'High').length}
          </Text>
          <Text style={styles.statLabel}>High Risk</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#2e7d32' }]}>
            {DATASET_ROWS.filter((r) => r[9] === 'Low').length}
          </Text>
          <Text style={styles.statLabel}>Low Risk</Text>
        </View>
      </View>

      <ScrollView style={styles.tableContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator>
          <View>
            {/* Header Row */}
            <View style={styles.tableHeader}>
              {DATASET_COLUMNS.map((col, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.headerCell}
                  onPress={() => handleSort(index)}
                >
                  <Text style={styles.headerCellText}>
                    {col} {sortColumn === index ? (sortAsc ? '▲' : '▼') : ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Data Rows */}
            {sortedRows.map((row, rowIndex) => (
              <View
                key={rowIndex}
                style={[
                  styles.tableRow,
                  rowIndex % 2 === 0 ? styles.evenRow : styles.oddRow,
                ]}
              >
                {row.map((cell, cellIndex) => (
                  <View key={cellIndex} style={styles.cell}>
                    <Text
                      style={[
                        styles.cellText,
                        cellIndex === 9 && cell === 'High' && styles.highRisk,
                        cellIndex === 9 && cell === 'Low' && styles.lowRisk,
                      ]}
                    >
                      {cell}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  headerBar: {
    backgroundColor: '#1C5E55',
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#cde8e4',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    padding: 12,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C5E55',
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  tableContainer: {
    flex: 1,
    margin: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1C5E55',
  },
  headerCell: {
    width: 100,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#246B61',
  },
  headerCellText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
  },
  evenRow: {
    backgroundColor: '#E3EAEB',
  },
  oddRow: {
    backgroundColor: '#fff',
  },
  cell: {
    width: 100,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },
  cellText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  highRisk: {
    color: '#d32f2f',
    fontWeight: 'bold',
  },
  lowRisk: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
});

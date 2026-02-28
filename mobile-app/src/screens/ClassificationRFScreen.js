import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { RF_THRESHOLDS } from '../data/sampleDataset';

function classifyRF(patientData) {
  const indicators = [];
  let highCount = 0;

  for (const rule of RF_THRESHOLDS.highRiskIndicators) {
    const value = patientData[rule.field];
    let isHighRisk = false;

    if (rule.direction === 'above') {
      isHighRisk = value > rule.threshold;
    } else {
      isHighRisk = value < rule.threshold;
    }

    indicators.push({
      field: rule.field,
      value,
      threshold: rule.threshold,
      direction: rule.direction,
      isHighRisk,
    });

    if (isHighRisk) highCount++;
  }

  const totalIndicators = RF_THRESHOLDS.highRiskIndicators.length;
  const confidence = ((highCount / totalIndicators) * 100).toFixed(1);
  const prediction =
    highCount >= RF_THRESHOLDS.minHighRiskIndicators ? 'High Risk' : 'Low Risk';

  return {
    prediction,
    confidence,
    highCount,
    totalIndicators,
    indicators,
  };
}

const FIELD_LABELS = {
  age: 'Age',
  heartRate: 'Heart Rate',
  bpSystolic: 'BP Systolic',
  temperature: 'Temperature',
  spo2: 'SpO2',
  respRate: 'Resp Rate',
};

export default function ClassificationRFScreen() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('M');
  const [heartRate, setHeartRate] = useState('');
  const [bpSystolic, setBpSystolic] = useState('');
  const [bpDiastolic, setBpDiastolic] = useState('');
  const [temperature, setTemperature] = useState('');
  const [spo2, setSpo2] = useState('');
  const [respRate, setRespRate] = useState('');
  const [result, setResult] = useState(null);

  const handleClassify = () => {
    if (!age || !heartRate || !bpSystolic || !bpDiastolic || !temperature || !spo2 || !respRate) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const patientData = {
      age: parseFloat(age),
      heartRate: parseFloat(heartRate),
      bpSystolic: parseFloat(bpSystolic),
      bpDiastolic: parseFloat(bpDiastolic),
      temperature: parseFloat(temperature),
      spo2: parseFloat(spo2),
      respRate: parseFloat(respRate),
    };

    const classification = classifyRF(patientData);
    setResult(classification);
  };

  const handleClear = () => {
    setAge('');
    setGender('M');
    setHeartRate('');
    setBpSystolic('');
    setBpDiastolic('');
    setTemperature('');
    setSpo2('');
    setRespRate('');
    setResult(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.headerBar}>
          <Text style={styles.headerTitle}>Classification (Random Forest)</Text>
          <Text style={styles.headerSubtitle}>
            Random Forest Algorithm for Patient Risk Classification
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Patient Vitals</Text>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Age</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 65"
                placeholderTextColor="#999"
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderRow}>
                <TouchableOpacity
                  style={[styles.genderButton, gender === 'M' && styles.genderActive]}
                  onPress={() => setGender('M')}
                >
                  <Text style={[styles.genderText, gender === 'M' && styles.genderActiveText]}>
                    Male
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.genderButton, gender === 'F' && styles.genderActive]}
                  onPress={() => setGender('F')}
                >
                  <Text style={[styles.genderText, gender === 'F' && styles.genderActiveText]}>
                    Female
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Heart Rate (bpm)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 110"
                placeholderTextColor="#999"
                value={heartRate}
                onChangeText={setHeartRate}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Respiratory Rate</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 28"
                placeholderTextColor="#999"
                value={respRate}
                onChangeText={setRespRate}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>BP Systolic</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 180"
                placeholderTextColor="#999"
                value={bpSystolic}
                onChangeText={setBpSystolic}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>BP Diastolic</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 110"
                placeholderTextColor="#999"
                value={bpDiastolic}
                onChangeText={setBpDiastolic}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Temperature (F)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 101.2"
                placeholderTextColor="#999"
                value={temperature}
                onChangeText={setTemperature}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>SpO2 (%)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 88"
                placeholderTextColor="#999"
                value={spo2}
                onChangeText={setSpo2}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.classifyButton} onPress={handleClassify}>
              <Text style={styles.buttonText}>Classify Patient</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        {result && (
          <View
            style={[
              styles.resultCard,
              result.prediction === 'High Risk' ? styles.highRiskCard : styles.lowRiskCard,
            ]}
          >
            <Text style={styles.resultTitle}>Classification Result</Text>
            <Text
              style={[
                styles.resultPrediction,
                result.prediction === 'High Risk' ? styles.highRiskText : styles.lowRiskText,
              ]}
            >
              {result.prediction}
            </Text>

            <Text style={styles.confidenceText}>
              {result.highCount} of {result.totalIndicators} risk indicators triggered
            </Text>

            <View style={styles.indicatorsContainer}>
              <Text style={styles.indicatorsTitle}>Decision Tree Indicators:</Text>
              {result.indicators.map((ind, index) => (
                <View key={index} style={styles.indicatorRow}>
                  <Text style={styles.indicatorField}>
                    {FIELD_LABELS[ind.field] || ind.field}
                  </Text>
                  <Text style={styles.indicatorValue}>
                    {ind.value} {ind.direction === 'above' ? '>' : '<'} {ind.threshold}
                  </Text>
                  <Text
                    style={[
                      styles.indicatorStatus,
                      ind.isHighRisk ? styles.indicatorHigh : styles.indicatorLow,
                    ]}
                  >
                    {ind.isHighRisk ? 'HIGH' : 'NORMAL'}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={styles.algorithmNote}>
              Algorithm: Random Forest (Ensemble of Decision Trees)
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerBar: {
    backgroundColor: '#1C5E55',
    padding: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#cde8e4',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    margin: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#333',
  },
  genderRow: {
    flexDirection: 'row',
  },
  genderButton: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  genderActive: {
    backgroundColor: '#1C5E55',
    borderColor: '#1C5E55',
  },
  genderText: {
    fontSize: 14,
    color: '#555',
  },
  genderActiveText: {
    color: '#fff',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  classifyButton: {
    flex: 2,
    backgroundColor: '#1C5E55',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    margin: 12,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  highRiskCard: {
    backgroundColor: '#fff5f5',
    borderWidth: 2,
    borderColor: '#d32f2f',
  },
  lowRiskCard: {
    backgroundColor: '#f5fff5',
    borderWidth: 2,
    borderColor: '#2e7d32',
  },
  resultTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  resultPrediction: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  highRiskText: {
    color: '#d32f2f',
  },
  lowRiskText: {
    color: '#2e7d32',
  },
  confidenceText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  indicatorsContainer: {
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  indicatorsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 8,
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  indicatorField: {
    fontSize: 12,
    color: '#555',
    flex: 1,
  },
  indicatorValue: {
    fontSize: 12,
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  indicatorStatus: {
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
    textAlign: 'center',
  },
  indicatorHigh: {
    backgroundColor: '#ffebee',
    color: '#d32f2f',
  },
  indicatorLow: {
    backgroundColor: '#e8f5e9',
    color: '#2e7d32',
  },
  algorithmNote: {
    fontSize: 11,
    color: '#aaa',
    fontStyle: 'italic',
  },
});

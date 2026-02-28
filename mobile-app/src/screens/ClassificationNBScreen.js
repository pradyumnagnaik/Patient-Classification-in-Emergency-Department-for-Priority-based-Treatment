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
import { NB_PARAMS } from '../data/sampleDataset';

function gaussianProbability(x, mean, std) {
  const exponent = Math.exp(-Math.pow(x - mean, 2) / (2 * Math.pow(std, 2)));
  return (1 / (Math.sqrt(2 * Math.PI) * std)) * exponent;
}

function classifyNB(patientData) {
  const features = [
    { key: 'age', value: patientData.age },
    { key: 'heartRate', value: patientData.heartRate },
    { key: 'bpSystolic', value: patientData.bpSystolic },
    { key: 'bpDiastolic', value: patientData.bpDiastolic },
    { key: 'temperature', value: patientData.temperature },
    { key: 'spo2', value: patientData.spo2 },
    { key: 'respRate', value: patientData.respRate },
  ];

  let highProb = Math.log(NB_PARAMS.high.prior);
  let lowProb = Math.log(NB_PARAMS.low.prior);

  for (const feat of features) {
    const highGauss = gaussianProbability(
      feat.value,
      NB_PARAMS.high[feat.key].mean,
      NB_PARAMS.high[feat.key].std
    );
    const lowGauss = gaussianProbability(
      feat.value,
      NB_PARAMS.low[feat.key].mean,
      NB_PARAMS.low[feat.key].std
    );
    highProb += Math.log(highGauss || 1e-10);
    lowProb += Math.log(lowGauss || 1e-10);
  }

  const totalLog = Math.max(highProb, lowProb);
  const highNorm = Math.exp(highProb - totalLog);
  const lowNorm = Math.exp(lowProb - totalLog);
  const sum = highNorm + lowNorm;

  return {
    prediction: highProb > lowProb ? 'High Risk' : 'Low Risk',
    highProbability: ((highNorm / sum) * 100).toFixed(1),
    lowProbability: ((lowNorm / sum) * 100).toFixed(1),
  };
}

export default function ClassificationNBScreen() {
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

    const classification = classifyNB(patientData);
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
          <Text style={styles.headerTitle}>Classification (Naive Bayes)</Text>
          <Text style={styles.headerSubtitle}>
            Gaussian Naive Bayes Algorithm for Patient Risk Classification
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
            <View style={styles.probContainer}>
              <View style={styles.probItem}>
                <Text style={styles.probLabel}>High Risk Probability</Text>
                <Text style={[styles.probValue, { color: '#d32f2f' }]}>
                  {result.highProbability}%
                </Text>
              </View>
              <View style={styles.probItem}>
                <Text style={styles.probLabel}>Low Risk Probability</Text>
                <Text style={[styles.probValue, { color: '#2e7d32' }]}>
                  {result.lowProbability}%
                </Text>
              </View>
            </View>
            <Text style={styles.algorithmNote}>
              Algorithm: Gaussian Naive Bayes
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
    marginBottom: 16,
  },
  highRiskText: {
    color: '#d32f2f',
  },
  lowRiskText: {
    color: '#2e7d32',
  },
  probContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  probItem: {
    alignItems: 'center',
  },
  probLabel: {
    fontSize: 11,
    color: '#888',
    marginBottom: 4,
  },
  probValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  algorithmNote: {
    fontSize: 11,
    color: '#aaa',
    fontStyle: 'italic',
  },
});

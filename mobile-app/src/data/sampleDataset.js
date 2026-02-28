// Sample training dataset for patient classification
// Based on the original TrainingDataset.xls used in the ASP.NET application
// Features: Age, Gender, Heart Rate, Blood Pressure (Systolic/Diastolic), Temperature, SpO2, Respiratory Rate, Risk Level

export const DATASET_COLUMNS = [
  'Patient ID',
  'Age',
  'Gender',
  'Heart Rate',
  'BP Systolic',
  'BP Diastolic',
  'Temperature',
  'SpO2',
  'Resp Rate',
  'Risk Level',
];

export const DATASET_ROWS = [
  ['P001', '65', 'M', '110', '180', '110', '101.2', '88', '28', 'High'],
  ['P002', '45', 'F', '78', '120', '80', '98.6', '98', '16', 'Low'],
  ['P003', '72', 'M', '95', '160', '95', '100.4', '91', '24', 'High'],
  ['P004', '30', 'F', '70', '115', '75', '98.2', '99', '14', 'Low'],
  ['P005', '58', 'M', '105', '150', '100', '102.0', '85', '30', 'High'],
  ['P006', '40', 'F', '82', '130', '85', '98.8', '97', '18', 'Low'],
  ['P007', '80', 'M', '120', '190', '115', '103.1', '82', '32', 'High'],
  ['P008', '35', 'F', '75', '118', '78', '98.4', '98', '15', 'Low'],
  ['P009', '55', 'M', '98', '145', '92', '100.8', '90', '22', 'High'],
  ['P010', '28', 'F', '68', '110', '70', '97.9', '99', '13', 'Low'],
  ['P011', '70', 'M', '115', '175', '108', '101.5', '86', '26', 'High'],
  ['P012', '42', 'F', '80', '125', '82', '98.7', '97', '17', 'Low'],
  ['P013', '62', 'M', '108', '165', '102', '101.8', '87', '29', 'High'],
  ['P014', '33', 'F', '72', '116', '76', '98.3', '99', '14', 'Low'],
  ['P015', '78', 'M', '125', '185', '112', '102.5', '83', '31', 'High'],
  ['P016', '38', 'F', '76', '122', '80', '98.5', '98', '16', 'Low'],
  ['P017', '68', 'M', '102', '170', '105', '101.0', '89', '25', 'High'],
  ['P018', '48', 'F', '85', '135', '88', '99.2', '96', '19', 'Low'],
  ['P019', '75', 'M', '118', '182', '110', '102.2', '84', '30', 'High'],
  ['P020', '25', 'F', '65', '108', '68', '97.8', '99', '12', 'Low'],
  ['P021', '60', 'M', '100', '155', '98', '100.6', '90', '23', 'High'],
  ['P022', '50', 'F', '88', '140', '90', '99.5', '95', '20', 'Low'],
  ['P023', '82', 'M', '130', '195', '118', '103.5', '80', '34', 'High'],
  ['P024', '36', 'F', '74', '120', '78', '98.4', '98', '15', 'Low'],
  ['P025', '66', 'M', '112', '172', '106', '101.3', '88', '27', 'High'],
  ['P026', '44', 'F', '81', '128', '84', '98.9', '97', '17', 'Low'],
  ['P027', '73', 'M', '122', '178', '108', '102.0', '85', '29', 'High'],
  ['P028', '32', 'F', '71', '114', '74', '98.1', '99', '14', 'Low'],
  ['P029', '56', 'M', '96', '148', '94', '100.2', '91', '22', 'High'],
  ['P030', '29', 'F', '67', '112', '72', '97.9', '99', '13', 'Low'],
];

// Naive Bayes classification parameters (pre-computed from training data)
export const NB_PARAMS = {
  high: {
    prior: 0.5,
    age: { mean: 66.0, std: 8.5 },
    heartRate: { mean: 110.4, std: 10.2 },
    bpSystolic: { mean: 170.3, std: 13.5 },
    bpDiastolic: { mean: 105.2, std: 7.8 },
    temperature: { mean: 101.5, std: 0.9 },
    spo2: { mean: 86.4, std: 3.2 },
    respRate: { mean: 27.4, std: 3.1 },
  },
  low: {
    prior: 0.5,
    age: { mean: 37.1, std: 7.8 },
    heartRate: { mean: 76.1, std: 6.5 },
    bpSystolic: { mean: 121.5, std: 9.2 },
    bpDiastolic: { mean: 78.6, std: 6.1 },
    temperature: { mean: 98.5, std: 0.4 },
    spo2: { mean: 97.9, std: 1.2 },
    respRate: { mean: 15.5, std: 2.3 },
  },
};

// Random Forest simplified decision boundaries
export const RF_THRESHOLDS = {
  highRiskIndicators: [
    { field: 'heartRate', threshold: 95, direction: 'above' },
    { field: 'bpSystolic', threshold: 145, direction: 'above' },
    { field: 'temperature', threshold: 100.0, direction: 'above' },
    { field: 'spo2', threshold: 92, direction: 'below' },
    { field: 'respRate', threshold: 22, direction: 'above' },
    { field: 'age', threshold: 55, direction: 'above' },
  ],
  minHighRiskIndicators: 3, // Need at least 3 indicators to classify as high risk
};

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../utils/storage';

export default function ProfileScreen() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [emailId, setEmailId] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setMobile(user.mobile || '');
      setEmailId(user.email || '');
    }
  }, [user]);

  const validateEmail = (emailStr) => {
    const re = /\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/;
    return re.test(emailStr);
  };

  const validateMobile = (mobileStr) => {
    return /^\d{10}$/.test(mobileStr);
  };

  const handleUpdate = async () => {
    if (!name || !mobile || !emailId) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (!validateEmail(emailId)) {
      Alert.alert('Error', 'Invalid email format');
      return;
    }
    if (!validateMobile(mobile)) {
      Alert.alert('Error', 'Mobile number must be exactly 10 digits');
      return;
    }

    setLoading(true);
    try {
      const updatedUser = await updateUserProfile(user.id, {
        name,
        mobile,
        email: emailId,
      });
      updateUser(updatedUser);
      Alert.alert('Success', 'Profile Updated Successfully');
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Update Your Profile</Text>
          <View style={styles.divider} />

          <View style={styles.memberIdContainer}>
            <Text style={styles.memberIdLabel}>Member Id: </Text>
            <Text style={styles.memberIdValue}>{user?.id || ''}</Text>
          </View>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Mobile (10 digits)"
            placeholderTextColor="#999"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="phone-pad"
            maxLength={10}
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Email Id"
            placeholderTextColor="#999"
            value={emailId}
            onChangeText={setEmailId}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleUpdate}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Updating...' : 'Update Profile'}
            </Text>
          </TouchableOpacity>
        </View>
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
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C5E55',
    marginBottom: 8,
  },
  divider: {
    height: 3,
    backgroundColor: '#1C5E55',
    borderRadius: 2,
    marginBottom: 20,
  },
  memberIdContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  memberIdLabel: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: 14,
  },
  memberIdValue: {
    color: '#1C5E55',
    fontSize: 14,
    fontWeight: '600',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
    color: '#333',
  },
  button: {
    backgroundColor: '#1C5E55',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonDisabled: {
    backgroundColor: '#8aaba6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

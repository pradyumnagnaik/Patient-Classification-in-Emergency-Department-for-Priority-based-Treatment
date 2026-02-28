import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@users';
const CURRENT_USER_KEY = '@current_user';
const NOTES_KEY = '@notes';

export const getUsers = async () => {
  try {
    const data = await AsyncStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveUsers = async (users) => {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = async (user) => {
  const users = await getUsers();
  const exists = users.find((u) => u.email === user.email);
  if (exists) {
    throw new Error('User with this email already exists');
  }
  const newUser = { ...user, id: Date.now().toString() };
  users.push(newUser);
  await saveUsers(users);
  return newUser;
};

export const loginUser = async (email, password) => {
  const users = await getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Invalid email or password');
  }
  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
};

export const getCurrentUser = async () => {
  try {
    const data = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const logoutUser = async () => {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
};

export const updateUserProfile = async (userId, updates) => {
  const users = await getUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) throw new Error('User not found');
  users[index] = { ...users[index], ...updates };
  await saveUsers(users);
  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[index]));
  return users[index];
};

export const updateUserPassword = async (userId, oldPassword, newPassword) => {
  const users = await getUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) throw new Error('User not found');
  if (users[index].password !== oldPassword) {
    throw new Error('Old password is incorrect');
  }
  users[index].password = newPassword;
  await saveUsers(users);
  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[index]));
  return users[index];
};

export const getNotes = async () => {
  try {
    const data = await AsyncStorage.getItem(NOTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveNote = async (content) => {
  const notes = await getNotes();
  const note = {
    id: Date.now().toString(),
    date: new Date().toLocaleString(),
    content,
  };
  notes.unshift(note);
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  return note;
};

export const deleteNote = async (noteId) => {
  const notes = await getNotes();
  const filtered = notes.filter((n) => n.id !== noteId);
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(filtered));
  return filtered;
};

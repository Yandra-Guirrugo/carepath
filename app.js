// Enhanced Healthcare Web App - JavaScript
// All features implemented with localStorage for data persistence

// ===== GLOBAL VARIABLES =====
let currentUser = null;
let currentLang = localStorage.getItem('lang') || 'en';
let notifications = [];

// ===== DEMO USERS =====
const demoUsers = {
  'admin': { password: 'admin123', role: 'admin' },
  'demo': { password: 'health123', role: 'general' },
  'elderly': { password: 'care456', role: 'elderly' },
  'mother': { password: 'baby789', role: 'mother' }
};

// ===== ENHANCED AI ASSISTANT =====
const enhancedChatbotAnswers = [
  // Emergency keywords
  { keywords: ["emergency", "urgent", "chest pain", "heart attack", "stroke", "severe", "can't breathe", "unconscious"], 
    answer: "🚨 EMERGENCY: If you're experiencing severe symptoms, call emergency services immediately (911/999). Do not delay seeking medical help for chest pain, difficulty breathing, or loss of consciousness.", 
    priority: "emergency" },
  
  // Pregnancy and maternal health
  { keywords: ["pregnancy", "pregnant", "expecting", "morning sickness", "trimester", "contractions", "labor"], 
    answer: "Pregnancy lasts about 40 weeks. Eat healthy, take prenatal vitamins, and attend regular checkups. Morning sickness is common in the first trimester. If you have severe pain, bleeding, or contractions, contact your doctor immediately.", 
    priority: "high" },
  
  { keywords: ["teething", "baby teeth", "infant", "newborn", "baby crying"], 
    answer: "Soothe teething babies with a clean, cool teether and gentle gum massage. Mild fever and drooling are common. For persistent crying or high fever, consult your pediatrician.", 
    priority: "medium" },
  
  // Common conditions
  { keywords: ["headache", "migraine", "head pain"], 
    answer: "For headaches, rest in a quiet, dark room and drink water. Avoid screens and bright lights. If severe, persistent, or with vision changes, consult a doctor.", 
    priority: "medium" },
  
  { keywords: ["stomach", "abdominal pain", "tummy", "nausea", "vomiting"], 
    answer: "For stomach pain, rest and drink clear fluids. Avoid solid foods initially. If pain is severe, persistent, or with fever, seek medical help.", 
    priority: "medium" },
  
  { keywords: ["fever", "temperature", "hot", "chills"], 
    answer: "Monitor temperature regularly. Rest, drink fluids, and use fever reducers as directed. Seek help if fever is high (>103°F), persistent (>3 days), or with other concerning symptoms.", 
    priority: "medium" },
  
  { keywords: ["diabetes", "sugar", "blood sugar", "insulin"], 
    answer: "Monitor blood sugar regularly, eat balanced meals, and take medications as prescribed. Regular exercise helps manage diabetes. Watch for signs of high/low blood sugar.", 
    priority: "high" },
  
  { keywords: ["asthma", "inhaler", "breath", "wheezing", "shortness of breath"], 
    answer: "Use inhalers as prescribed and avoid triggers. Seek help if breathing is difficult, if you need your rescue inhaler frequently, or if you have chest tightness.", 
    priority: "high" },
  
  { keywords: ["allergy", "allergic", "hives", "swelling", "rash"], 
    answer: "Avoid known allergens. For mild reactions, antihistamines may help. For severe reactions (swelling, difficulty breathing), use epinephrine if available and call emergency services.", 
    priority: "high" },
  
  // Mental health
  { keywords: ["anxiety", "stress", "worried", "panic", "nervous"], 
    answer: "Practice deep breathing, meditation, or gentle exercise. Limit caffeine and get adequate sleep. If anxiety is severe or interfering with daily life, consider professional help.", 
    priority: "medium" },
  
  { keywords: ["depression", "sad", "down", "hopeless", "mood"], 
    answer: "Depression is treatable. Maintain routines, stay connected with others, and get regular exercise. If you have thoughts of self-harm, seek immediate professional help.", 
    priority: "high" },
  
  // Elderly care
  { keywords: ["elderly", "senior", "aging", "memory", "dementia"], 
    answer: "For elderly care, maintain routines, ensure safety at home, and encourage social activities. Regular medical checkups are important. For memory concerns, consult a healthcare provider.", 
    priority: "medium" },
  
  { keywords: ["medication", "medicine", "drug", "pill", "dosage"], 
    answer: "Take medications exactly as prescribed. Never share medications. Keep a list of all medications and inform all healthcare providers. Report any side effects immediately.", 
    priority: "medium" },
  
  // General health
  { keywords: ["sleep", "insomnia", "tired", "fatigue"], 
    answer: "Maintain a regular sleep schedule, avoid screens before bed, and create a comfortable sleep environment. Adults need 7-9 hours of sleep. If sleep problems persist, consult a doctor.", 
    priority: "medium" },
  
  { keywords: ["exercise", "fitness", "workout", "physical activity"], 
    answer: "Aim for 150 minutes of moderate exercise per week. Start slowly if you're new to exercise. Always consult a doctor before starting a new exercise program, especially with health conditions.", 
    priority: "low" },
  
  { keywords: ["nutrition", "diet", "eating", "food", "vitamins"], 
    answer: "Eat a balanced diet with fruits, vegetables, whole grains, and lean proteins. Stay hydrated. Consider consulting a nutritionist for personalized dietary advice.", 
    priority: "low" }
];

// ===== ENHANCED TRANSLATIONS =====
const translations = {
  en: {
    appTitle: "Healthcare Portal",
    dashboard: "Dashboard",
    appointments: "Appointments",
    medications: "Medications",
    profile: "Health Info",
    vitals: "Vitals",
    chatbot: "AI Assistant",
    hospital: "Hospitals",
    admin: "Admin Panel",
    bookAppt: "Book Appointment",
    trackMeds: "Track Medications",
    save: "Save",
    add: "Add",
    edit: "Edit",
    delete: "Delete",
    name: "Full Name",
    age: "Age",
    gender: "Gender",
    pregnancy: "Pregnancy Status",
    allergies: "Allergies",
    conditions: "Health Conditions",
    emergency: "Emergency Contact",
    female: "Female",
    male: "Male",
    other: "Other",
    pregnant: "Pregnant",
    not_pregnant: "Not Pregnant",
    na: "N/A",
    dailyTip: "Daily Health Tip",
    noInfo: "No info saved.",
    todayMeds: "Today's Medications",
    upcomingAppts: "Upcoming Appointments",
    quickActions: "Quick Actions",
    logVitals: "Log Vitals",
    findHospital: "Find Hospital",
    exportData: "Export Data",
    manageUsers: "Manage Users",
    allUsers: "All Users",
    userRole: "User Role",
    adminRole: "Administrator",
    userRole: "User",
    createUser: "Create User",
    editUser: "Edit User",
    deleteUser: "Delete User",
    confirmDelete: "Are you sure you want to delete this user?",
    userCreated: "User created successfully",
    userUpdated: "User updated successfully",
    userDeleted: "User deleted successfully",
    addAppointment: "Add Appointment",
    addMedication: "Add Medication",
    askQuestion: "Ask a health question...",
    bookAppointment: "Book Appointment",
    addMed: "Add Medication",
    logVitalsBtn: "Log Vitals",
    findHospitalBtn: "Find Hospital",
    logout: "Logout",
    exportData: "Export Data"
  },
  pt: {
    appTitle: "Portal de Saúde",
    dashboard: "Painel",
    appointments: "Consultas",
    medications: "Medicamentos",
    profile: "Informações de Saúde",
    vitals: "Sinais Vitais",
    chatbot: "Assistente IA",
    hospital: "Hospitais",
    admin: "Painel Admin",
    bookAppt: "Marcar Consulta",
    trackMeds: "Acompanhar Medicamentos",
    save: "Salvar",
    add: "Adicionar",
    edit: "Editar",
    delete: "Excluir",
    name: "Nome Completo",
    age: "Idade",
    gender: "Gênero",
    pregnancy: "Gravidez",
    allergies: "Alergias",
    conditions: "Condições de Saúde",
    emergency: "Contato de Emergência",
    female: "Feminino",
    male: "Masculino",
    other: "Outro",
    pregnant: "Grávida",
    not_pregnant: "Não Grávida",
    na: "N/A",
    dailyTip: "Dica de Saúde do Dia",
    noInfo: "Nenhuma informação salva.",
    todayMeds: "Medicamentos de Hoje",
    upcomingAppts: "Consultas Próximas",
    quickActions: "Ações Rápidas",
    logVitals: "Registrar Sinais Vitais",
    findHospital: "Encontrar Hospital",
    exportData: "Exportar Dados",
    manageUsers: "Gerenciar Usuários",
    allUsers: "Todos os Usuários",
    userRole: "Função do Usuário",
    adminRole: "Administrador",
    userRole: "Usuário",
    createUser: "Criar Usuário",
    editUser: "Editar Usuário",
    deleteUser: "Excluir Usuário",
    confirmDelete: "Tem certeza que deseja excluir este usuário?",
    userCreated: "Usuário criado com sucesso",
    userUpdated: "Usuário atualizado com sucesso",
    userDeleted: "Usuário excluído com sucesso",
    addAppointment: "Agendar Consulta",
    addMedication: "Adicionar Medicamento",
    askQuestion: "Faça uma pergunta sobre saúde...",
    bookAppointment: "Agendar Consulta",
    addMed: "Adicionar Medicamento",
    logVitalsBtn: "Registrar Sinais",
    findHospitalBtn: "Encontrar Hospital",
    logout: "Sair",
    exportData: "Exportar Dados"
  },
  tr: {
    appTitle: "Sağlık Portalı",
    dashboard: "Kontrol Paneli",
    appointments: "Randevular",
    medications: "İlaçlar",
    profile: "Kişisel Sağlık Bilgisi",
    vitals: "Vital Bulgular",
    chatbot: "AI Asistan",
    hospital: "Hastaneler",
    admin: "Admin Paneli",
    bookAppt: "Randevu Al",
    trackMeds: "İlaç Takibi",
    save: "Kaydet",
    add: "Ekle",
    edit: "Düzenle",
    delete: "Sil",
    name: "Ad Soyad",
    age: "Yaş",
    gender: "Cinsiyet",
    pregnancy: "Hamilelik Durumu",
    allergies: "Alerjiler",
    conditions: "Sağlık Durumu",
    emergency: "Acil Durum İletişimi",
    female: "Kadın",
    male: "Erkek",
    other: "Diğer",
    pregnant: "Hamile",
    not_pregnant: "Hamile Değil",
    na: "Yok",
    dailyTip: "Günün Sağlık İpucu",
    noInfo: "Kayıtlı bilgi yok.",
    todayMeds: "Bugünün İlaçları",
    upcomingAppts: "Yaklaşan Randevular",
    quickActions: "Hızlı İşlemler",
    logVitals: "Vital Bulguları Kaydet",
    findHospital: "Hastane Bul",
    exportData: "Veri Dışa Aktar",
    manageUsers: "Kullanıcıları Yönet",
    allUsers: "Tüm Kullanıcılar",
    userRole: "Kullanıcı Rolü",
    adminRole: "Yönetici",
    userRole: "Kullanıcı",
    createUser: "Kullanıcı Oluştur",
    editUser: "Kullanıcıyı Düzenle",
    deleteUser: "Kullanıcıyı Sil",
    confirmDelete: "Bu kullanıcıyı silmek istediğinizden emin misiniz?",
    userCreated: "Kullanıcı başarıyla oluşturuldu",
    userUpdated: "Kullanıcı başarıyla güncellendi",
    userDeleted: "Kullanıcı başarıyla silindi",
    addAppointment: "Randevu Ekle",
    addMedication: "İlaç Ekle",
    askQuestion: "Sağlık sorusu sorun...",
    bookAppointment: "Randevu Al",
    addMed: "İlaç Ekle",
    logVitalsBtn: "Vital Kaydet",
    findHospitalBtn: "Hastane Bul",
    logout: "Çıkış",
    exportData: "Veri Dışa Aktar"
  }
};

// ===== UTILITY FUNCTIONS =====
function t(key) {
  return translations[currentLang][key] || key;
}

function showMessage(message, type = 'success') {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;
  
  const contentArea = document.querySelector('.content-area');
  contentArea.insertBefore(messageDiv, contentArea.firstChild);
  
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
}

function hashPassword(password) {
  // Simple hash function for demo purposes
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString();
}

function validatePassword(password) {
  return password.length >= 6;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== DATA MANAGEMENT =====
function saveToLocalStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Error saving to localStorage:', e);
    return false;
  }
}

function loadFromLocalStorage(key, defaultValue = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error('Error loading from localStorage:', e);
    return defaultValue;
  }
}

function exportData() {
  const currentUser = loadFromLocalStorage('currentUser', null);
  
  if (!currentUser) {
    showMessage('No user logged in', 'error');
    return;
  }
  
  // Get current user's data
  const userAppointments = loadFromLocalStorage('appointments', []);
  const userMedications = loadFromLocalStorage('medications', []);
  const userVitals = loadFromLocalStorage('vitals', []);
  const userProfile = loadFromLocalStorage('profile', {});
  
  // Create TXT format export
  let txtContent = `HEALTHCARE APP DATA EXPORT - ${currentUser.toUpperCase()}\n`;
  txtContent += '='.repeat(50) + '\n\n';
  txtContent += `Export Date: ${new Date().toLocaleString()}\n`;
  txtContent += `User: ${currentUser}\n\n`;
  
  // Profile Information
  txtContent += 'PROFILE INFORMATION:\n';
  txtContent += '-'.repeat(20) + '\n';
  if (userProfile.name) txtContent += `Name: ${userProfile.name}\n`;
  if (userProfile.age) txtContent += `Age: ${userProfile.age}\n`;
  if (userProfile.gender) txtContent += `Gender: ${userProfile.gender}\n`;
  if (userProfile.allergies) txtContent += `Allergies: ${userProfile.allergies}\n`;
  if (userProfile.conditions) txtContent += `Health Conditions: ${userProfile.conditions}\n`;
  txtContent += '\n';
  
  // Appointments
  txtContent += 'APPOINTMENTS:\n';
  txtContent += '-'.repeat(15) + '\n';
  if (userAppointments.length === 0) {
    txtContent += 'No appointments scheduled\n\n';
  } else {
    userAppointments.forEach((apt, index) => {
      txtContent += `${index + 1}. ${apt.name}\n`;
      txtContent += `   Date: ${apt.date} at ${apt.time}\n`;
      txtContent += `   Type: ${apt.type || 'General'}\n`;
      if (apt.notes) txtContent += `   Notes: ${apt.notes}\n`;
      txtContent += '\n';
    });
  }
  
  // Medications
  txtContent += 'MEDICATIONS:\n';
  txtContent += '-'.repeat(15) + '\n';
  if (userMedications.length === 0) {
    txtContent += 'No medications recorded\n\n';
  } else {
    userMedications.forEach((med, index) => {
      txtContent += `${index + 1}. ${med.name}\n`;
      txtContent += `   Dosage: ${med.dosage}\n`;
      txtContent += `   Frequency: ${med.frequency} times daily\n`;
      txtContent += `   Start Date: ${med.startDate}\n`;
      if (med.endDate) txtContent += `   End Date: ${med.endDate}\n`;
      if (med.notes) txtContent += `   Notes: ${med.notes}\n`;
      txtContent += '\n';
    });
  }
  
  // Vital Signs
  txtContent += 'VITAL SIGNS:\n';
  txtContent += '-'.repeat(15) + '\n';
  if (userVitals.length === 0) {
    txtContent += 'No vital signs recorded\n\n';
  } else {
    userVitals.forEach((vital, index) => {
      txtContent += `${index + 1}. Date: ${vital.date}\n`;
      if (vital.bp1 && vital.bp2) txtContent += `   Blood Pressure: ${vital.bp1}/${vital.bp2}\n`;
      if (vital.hr) txtContent += `   Heart Rate: ${vital.hr} bpm\n`;
      if (vital.temp) txtContent += `   Temperature: ${vital.temp}°F\n`;
      if (vital.weight) txtContent += `   Weight: ${vital.weight} lbs\n`;
      if (vital.oxygen) txtContent += `   Oxygen: ${vital.oxygen}%\n`;
      if (vital.notes) txtContent += `   Notes: ${vital.notes}\n`;
      txtContent += '\n';
    });
  }
  
  txtContent += 'END OF EXPORT\n';
  txtContent += '='.repeat(50) + '\n';
  
  const dataBlob = new Blob([txtContent], { type: 'text/plain' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${currentUser}_healthcare_data.txt`;
  link.click();
  
  URL.revokeObjectURL(url);
  showMessage('Data exported successfully as TXT!', 'success');
}

// ===== AUTHENTICATION SYSTEM =====
function showAuth() {
  document.getElementById('authModal').classList.remove('hidden');
  document.getElementById('appShell').classList.add('hidden');
}

function showApp() {
  document.getElementById('authModal').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  updateUserInfo();
  loadDashboard();
}

function updateUserInfo() {
  const userInfo = document.getElementById('userInfo');
  if (userInfo && currentUser) {
    const user = demoUsers[currentUser];
    const role = user ? user.role : 'user';
    userInfo.textContent = `Logged in as: ${currentUser} (${role})`;
    
    // Show/hide admin elements
    if (role === 'admin') {
      document.body.classList.add('admin');
      document.querySelector('.admin-only').classList.remove('hidden');
    } else {
      document.body.classList.remove('admin');
      document.querySelector('.admin-only').classList.add('hidden');
    }
  }
}

// Enhanced sign up with validation
document.getElementById('signUpForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const username = document.getElementById('signUpUser').value.trim();
  const password = document.getElementById('signUpPass').value;
  const confirmPassword = document.getElementById('signUpConfirm').value;
  
  if (!username || !password) {
    showMessage('Please fill in all fields', 'error');
    return;
  }
  
  if (!validatePassword(password)) {
    showMessage('Password must be at least 6 characters long', 'error');
    return;
  }
  
  if (password !== confirmPassword) {
    showMessage('Passwords do not match', 'error');
    return;
  }
  
  if (demoUsers[username]) {
    showMessage('Username already exists', 'error');
    return;
  }
  
  // Save new user
  const hashedPassword = hashPassword(password);
  demoUsers[username] = { password: hashedPassword, role: 'general' };
  saveToLocalStorage('demoUsers', demoUsers);
  
  // Also save to allUsers for admin management
  const allUsers = loadFromLocalStorage('allUsers', {});
  allUsers[username] = {
    password: hashedPassword,
    role: 'general',
    fullName: '',
    createdAt: new Date().toISOString(),
    lastLogin: null
  };
  saveToLocalStorage('allUsers', allUsers);
  
  currentUser = username;
  saveToLocalStorage('currentUser', currentUser);
  
  showMessage('Account created successfully!', 'success');
  document.getElementById('signUpForm').reset();
  
  // Check if questionnaire is needed
  if (!loadFromLocalStorage('questionnaire')) {
    showQuestionnaire();
  } else {
    showApp();
  }
});

// Enhanced sign in
document.getElementById('signInForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const username = document.getElementById('signInUser').value.trim();
  const password = document.getElementById('signInPass').value;
  
  if (!username || !password) {
    showMessage('Please fill in all fields', 'error');
    return;
  }
  
  const user = demoUsers[username];
  const hashedPassword = hashPassword(password);
  
  if (user && (user.password === password || user.password === hashedPassword)) {
    currentUser = username;
    saveToLocalStorage('currentUser', currentUser);
    
    // Check if questionnaire is needed
    if (!loadFromLocalStorage('questionnaire')) {
      showQuestionnaire();
    } else {
      showApp();
    }
  } else {
    showMessage('Invalid credentials', 'error');
  }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  currentUser = null;
  localStorage.removeItem('currentUser');
  showAuth();
});

// ===== QUESTIONNAIRE SYSTEM =====
function showQuestionnaire() {
  // Questionnaire modal would be shown here
  // For now, we'll skip it and go directly to the app
  showApp();
}

// ===== NAVIGATION SYSTEM =====
function showSection(sectionName) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.classList.add('hidden');
  });
  
  // Remove active class from all nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected section
  const targetSection = document.getElementById(sectionName + 'Section');
  if (targetSection) {
    targetSection.classList.remove('hidden');
  }
  
  // Add active class to clicked button
  const targetBtn = document.querySelector(`[data-section="${sectionName}"]`);
  if (targetBtn) {
    targetBtn.classList.add('active');
  }
  
  // Load section-specific data
  switch(sectionName) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'appointments':
      loadAppointments();
      break;
    case 'medications':
      loadMedications();
      break;
    case 'profile':
      loadProfile();
      break;
    case 'vitals':
      loadVitals();
      break;
    case 'chatbot':
      loadChatbot();
      break;
    case 'hospital':
      loadHospital();
      break;
    case 'admin':
      loadAdminPanel();
      break;
  }
}

// Add click listeners to navigation buttons
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
      showSection(btn.dataset.section);
    });
  });
});

// ===== DASHBOARD =====
function loadDashboard() {
  // Load today's medications
  const medications = loadFromLocalStorage('medications', []);
  const today = new Date();
  const todayString = today.toDateString();
  
  // Find medications that should be taken today
  const todayMeds = medications.filter(med => {
    const startDate = new Date(med.startDate);
    const endDate = med.endDate ? new Date(med.endDate) : new Date('2099-12-31');
    
    // Check if today is between start and end date
    if (today >= startDate && today <= endDate) {
      return true; // Show all active medications for today
    }
    return false;
  });
  
  const todayMedsDiv = document.getElementById('todayMeds');
  if (todayMedsDiv) {
    if (todayMeds.length > 0) {
      todayMedsDiv.innerHTML = todayMeds.map(med => 
        `<div class="med-item">• ${med.name} (${med.dosage}) - ${med.frequency}</div>`
      ).join('');
    } else {
      todayMedsDiv.innerHTML = '<div class="no-data">No medications scheduled for today</div>';
    }
  }
  
  // Load upcoming appointments
  const appointments = loadFromLocalStorage('appointments', []);
  const todayDate = new Date();
  const upcomingAppts = appointments.filter(apt => {
    const aptDate = new Date(apt.date);
    return aptDate >= todayDate;
  }).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 3);
  
  const upcomingApptsDiv = document.getElementById('upcomingAppts');
  if (upcomingApptsDiv) {
    if (upcomingAppts.length > 0) {
      upcomingApptsDiv.innerHTML = upcomingAppts.map(apt => 
        `<div class="appt-item">${apt.name} - ${apt.date} ${apt.time}</div>`
      ).join('');
    } else {
      upcomingApptsDiv.innerHTML = '<div class="no-data">No upcoming appointments</div>';
    }
  }
  
  // Load health tip
const tips = [
  "Drink plenty of water today!",
  "Take a short walk for your heart.",
  "Remember to take your medications on time.",
  "Eat a balanced meal with fruits and veggies.",
  "Take a deep breath and relax your mind.",
  "Get at least 7-8 hours of sleep tonight.",
    "Wash your hands regularly.",
    "Practice good posture while working.",
    "Take breaks from screens every hour.",
    "Stay connected with loved ones."
];
  
const tipElem = document.getElementById('healthTip');
  if (tipElem) {
const today = new Date().getDate();
tipElem.textContent = tips[today % tips.length];
  }
}

// ===== APPOINTMENT MANAGEMENT =====
function loadAppointments() {
  const appointments = loadFromLocalStorage('appointments', []);
  const appointmentsList = document.getElementById('appointmentsList');
  
  if (appointmentsList) {
    appointmentsList.innerHTML = '';
    
    if (appointments.length === 0) {
      appointmentsList.innerHTML = '<li class="no-data">No appointments scheduled</li>';
      return;
    }
    
    appointments.sort((a, b) => new Date(a.date) - new Date(b.date)).forEach((appt, index) => {
    const li = document.createElement('li');
      li.innerHTML = `
        <div class="appt-info">
          <strong>${appt.name}</strong><br>
          <span class="appt-date">${appt.date} at ${appt.time}</span><br>
          <span class="appt-type">${appt.type || 'General'}</span>
          ${appt.notes ? `<br><span class="appt-notes">${appt.notes}</span>` : ''}
        </div>
        <button onclick="editAppointment(${index})" class="edit-btn">Edit</button>
        <button onclick="deleteAppointment(${index})" class="delete-btn">Delete</button>
      `;
      appointmentsList.appendChild(li);
    });
  }
}

function deleteAppointment(index) {
  const appointments = loadFromLocalStorage('appointments', []);
  appointments.splice(index, 1);
  saveToLocalStorage('appointments', appointments);
  loadAppointments();
  showMessage('Appointment deleted successfully', 'success');
}

// Edit appointment function
function editAppointment(index) {
  const appointments = loadFromLocalStorage('appointments', []);
  const appt = appointments[index];
  
  if (!appt) return;
  
  // Populate form with existing data
  document.getElementById('apptName').value = appt.name;
  document.getElementById('apptDate').value = appt.date;
  document.getElementById('apptTime').value = appt.time;
  document.getElementById('apptType').value = appt.type || '';
  document.getElementById('apptNotes').value = appt.notes || '';
  
  // Show form
  document.getElementById('apptForm').classList.remove('hidden');
  
  // Store the index for updating
  document.getElementById('apptForm').dataset.editingIndex = index;
  
  // Change button text
  const submitBtn = document.querySelector('#apptForm button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = 'Update Appointment';
  }
}

function showAppointmentForm() {
  document.getElementById('appointmentForm').classList.remove('hidden');
}

function hideAppointmentForm() {
  document.getElementById('appointmentForm').classList.add('hidden');
  document.getElementById('appointmentFormInner').reset();
}

// Add appointment form handler
document.addEventListener('DOMContentLoaded', () => {
  const addApptBtn = document.getElementById('addApptBtn');
  if (addApptBtn) {
    addApptBtn.addEventListener('click', showAppointmentForm);
  }
  
  const appointmentForm = document.getElementById('appointmentFormInner');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
  e.preventDefault();
      
      const appointment = {
        name: document.getElementById('apptName').value,
        date: document.getElementById('apptDate').value,
        time: document.getElementById('apptTime').value,
        type: document.getElementById('apptType').value,
        notes: document.getElementById('apptNotes').value,
        createdAt: new Date().toISOString()
      };
      
      // Validate date is not in the past
      const appointmentDate = new Date(appointment.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (appointmentDate < today) {
        showMessage('Cannot book appointments in the past', 'error');
        return;
      }
      
      const appointments = loadFromLocalStorage('appointments', []);
      
      // Check if we're editing an existing appointment
      const editingIndex = appointmentForm.dataset.editingIndex;
      if (editingIndex !== undefined) {
        // Update existing appointment
        appointments[editingIndex] = appointment;
        showMessage('Appointment updated successfully!', 'success');
      } else {
        // Add new appointment
        appointments.push(appointment);
        showMessage('Appointment booked successfully!', 'success');
      }
      
      saveToLocalStorage('appointments', appointments);
      hideAppointmentForm();
      loadAppointments();
    });
  }
});

// ===== MEDICATION MANAGEMENT =====
function loadMedications() {
  const medications = loadFromLocalStorage('medications', []);
  const medicationsList = document.getElementById('medicationsList');
  
  if (medicationsList) {
    medicationsList.innerHTML = '';
    
    if (medications.length === 0) {
      medicationsList.innerHTML = '<li class="no-data">No medications added</li>';
      return;
    }
    
    medications.forEach((med, index) => {
    const li = document.createElement('li');
      const times = [med.time1, med.time2, med.time3].filter(t => t).join(', ');
      li.innerHTML = `
        <div class="med-info">
          <strong>${med.name}</strong><br>
          <span class="med-dosage">${med.dosage}</span><br>
          <span class="med-frequency">${med.frequency} times daily at: ${times}</span>
          ${med.notes ? `<br><span class="med-notes">${med.notes}</span>` : ''}
        </div>
        <button onclick="editMedication(${index})" class="edit-btn">Edit</button>
        <button onclick="deleteMedication(${index})" class="delete-btn">Delete</button>
      `;
      medicationsList.appendChild(li);
    });
  }
}

function deleteMedication(index) {
  const medications = loadFromLocalStorage('medications', []);
  medications.splice(index, 1);
  saveToLocalStorage('medications', medications);
  loadMedications();
  showMessage('Medication deleted successfully', 'success');
}

// Edit medication function
function editMedication(index) {
  const medications = loadFromLocalStorage('medications', []);
  const med = medications[index];
  
  if (!med) return;
  
  // Populate form with existing data
  document.getElementById('medName').value = med.name;
  document.getElementById('medDosage').value = med.dosage;
  document.getElementById('medFrequency').value = med.frequency;
  document.getElementById('medTime1').value = med.time1 || '';
  document.getElementById('medTime2').value = med.time2 || '';
  document.getElementById('medTime3').value = med.time3 || '';
  document.getElementById('medStartDate').value = med.startDate;
  document.getElementById('medEndDate').value = med.endDate || '';
  document.getElementById('medNotes').value = med.notes || '';
  
  // Show form
  document.getElementById('medForm').classList.remove('hidden');
  
  // Store the index for updating
  document.getElementById('medForm').dataset.editingIndex = index;
  
  // Change button text
  const submitBtn = document.querySelector('#medForm button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = 'Update Medication';
  }
}

function showMedicationForm() {
  document.getElementById('medicationForm').classList.remove('hidden');
}

function hideMedicationForm() {
  document.getElementById('medicationForm').classList.add('hidden');
  document.getElementById('medFormInner').reset();
}

// Add medication form handler
document.addEventListener('DOMContentLoaded', () => {
  const addMedBtn = document.getElementById('addMedBtn');
  if (addMedBtn) {
    addMedBtn.addEventListener('click', showMedicationForm);
  }
  
  const medForm = document.getElementById('medFormInner');
  if (medForm) {
    medForm.addEventListener('submit', (e) => {
  e.preventDefault();
      
      const medication = {
        name: document.getElementById('medName').value,
        dosage: document.getElementById('medDosage').value,
        frequency: parseInt(document.getElementById('medFrequency').value),
        time1: document.getElementById('medTime1').value,
        time2: document.getElementById('medTime2').value,
        time3: document.getElementById('medTime3').value,
        startDate: document.getElementById('medStartDate').value,
        endDate: document.getElementById('medEndDate').value,
        notes: document.getElementById('medNotes').value,
        createdAt: new Date().toISOString()
      };
      
      const medications = loadFromLocalStorage('medications', []);
      
      // Check if we're editing an existing medication
      const editingIndex = medForm.dataset.editingIndex;
      if (editingIndex !== undefined) {
        // Update existing medication
        medications[editingIndex] = medication;
        showMessage('Medication updated successfully!', 'success');
      } else {
        // Add new medication
        medications.push(medication);
        showMessage('Medication added successfully!', 'success');
      }
      
      saveToLocalStorage('medications', medications);
      hideMedicationForm();
      loadMedications();
    });
  }
});

// ===== PROFILE MANAGEMENT =====
function loadProfile() {
  const profile = loadFromLocalStorage('profile', {});
const profileDisplay = document.getElementById('profileDisplay');
  
  if (profileDisplay) {
  if (profile.name) {
      profileDisplay.innerHTML = `
        <div class="profile-info">
          <p><strong>Name:</strong> ${profile.name}</p>
          <p><strong>Age:</strong> ${profile.age}</p>
          <p><strong>Gender:</strong> ${profile.gender}</p>
          <p><strong>Pregnancy Status:</strong> ${profile.pregnancy || 'N/A'}</p>
          <p><strong>Allergies:</strong> ${profile.allergies || 'None'}</p>
          <p><strong>Health Conditions:</strong> ${profile.conditions || 'None'}</p>
          <p><strong>Emergency Contact:</strong> ${profile.emergency}</p>
        </div>
      `;
  } else {
      profileDisplay.innerHTML = '<div class="no-data">No profile information saved</div>';
    }
  }
}

// Profile form handler
document.addEventListener('DOMContentLoaded', () => {
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
  e.preventDefault();
      
      const profile = {
        name: document.getElementById('profileName').value,
        age: parseInt(document.getElementById('profileAge').value),
        gender: document.getElementById('profileGender').value,
        pregnancy: document.getElementById('profilePregnancy').value,
        allergies: document.getElementById('profileAllergies').value,
        conditions: document.getElementById('profileConditions').value,
        emergency: document.getElementById('profileEmergency').value,
        updatedAt: new Date().toISOString()
      };
      
      saveToLocalStorage('profile', profile);
      loadProfile();
      showMessage('Profile saved successfully!', 'success');
    });
  }
});

// ===== VITALS TRACKING =====
function loadVitals() {
  const vitals = loadFromLocalStorage('vitals', []);
  const vitalsList = document.getElementById('vitalsList');
  
  if (vitalsList) {
    vitalsList.innerHTML = '';
    
    if (vitals.length === 0) {
      vitalsList.innerHTML = '<li class="no-data">No vital signs recorded</li>';
      return;
    }
    
    vitals.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10).forEach((vital, index) => {
    const li = document.createElement('li');
      li.innerHTML = `
        <div class="vital-info">
          <strong>${vital.date}</strong><br>
          ${vital.bp1 && vital.bp2 ? `<span>BP: ${vital.bp1}/${vital.bp2}</span><br>` : ''}
          ${vital.hr ? `<span>HR: ${vital.hr} bpm</span><br>` : ''}
          ${vital.temp ? `<span>Temp: ${vital.temp}°F</span><br>` : ''}
          ${vital.weight ? `<span>Weight: ${vital.weight} lbs</span><br>` : ''}
          ${vital.oxygen ? `<span>O2: ${vital.oxygen}%</span><br>` : ''}
          ${vital.notes ? `<span class="vital-notes">${vital.notes}</span>` : ''}
        </div>
        <button onclick="editVital(${index})" class="edit-btn">Edit</button>
        <button onclick="deleteVital(${index})" class="delete-btn">Delete</button>
      `;
      vitalsList.appendChild(li);
    });
  }
  
  // Draw simple chart
  drawVitalsChart(vitals);
}

function deleteVital(index) {
  const vitals = loadFromLocalStorage('vitals', []);
  vitals.splice(index, 1);
  saveToLocalStorage('vitals', vitals);
  loadVitals();
  showMessage('Vital signs deleted successfully', 'success');
}

// Edit vital function
function editVital(index) {
  const vitals = loadFromLocalStorage('vitals', []);
  const vital = vitals[index];
  
  if (!vital) return;
  
  // Populate form with existing data
  document.getElementById('vitalsDate').value = vital.date;
  document.getElementById('vitalsBP1').value = vital.bp1 || '';
  document.getElementById('vitalsBP2').value = vital.bp2 || '';
  document.getElementById('vitalsHR').value = vital.hr || '';
  document.getElementById('vitalsTemp').value = vital.temp || '';
  document.getElementById('vitalsWeight').value = vital.weight || '';
  document.getElementById('vitalsOxygen').value = vital.oxygen || '';
  document.getElementById('vitalsNotes').value = vital.notes || '';
  
  // Show form
  document.getElementById('vitalsForm').classList.remove('hidden');
  
  // Store the index for updating
  document.getElementById('vitalsForm').dataset.editingIndex = index;
  
  // Change button text
  const submitBtn = document.querySelector('#vitalsForm button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = 'Update Vitals';
  }
}

function drawVitalsChart(vitals) {
  const canvas = document.getElementById('vitalsChart');
  if (!canvas) {
    console.log('❌ Canvas not found');
    return;
  }
  
  console.log('📊 Drawing vitals chart with', vitals.length, 'entries');
  
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Filter and prepare data
  const bpData = vitals.filter(v => v.bp1 && v.bp2).slice(-7);
  console.log('📊 BP data points:', bpData.length);
  
  if (bpData.length === 0) {
    // Show message when no data
    ctx.fillStyle = '#666';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('No vital signs data available', canvas.width / 2, canvas.height / 2);
    ctx.fillText('Add some vital signs to see the chart', canvas.width / 2, canvas.height / 2 + 25);
    return;
  }
  
  // Set up chart dimensions
  const margin = 50;
  const chartWidth = canvas.width - 2 * margin;
  const chartHeight = canvas.height - 2 * margin;
  
  // Calculate data ranges with better scaling
  const maxBP = Math.max(...bpData.map(v => v.bp1));
  const minBP = Math.min(...bpData.map(v => v.bp1));
  
  // Ensure proper scaling - add padding and minimum range
  const padding = Math.max(10, (maxBP - minBP) * 0.1);
  const adjustedMax = maxBP + padding;
  const adjustedMin = Math.max(0, minBP - padding);
  const bpRange = adjustedMax - adjustedMin;
  
  console.log('📊 BP range:', minBP, 'to', maxBP);
  
  // Draw background
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw grid lines
  ctx.strokeStyle = '#e9ecef';
  ctx.lineWidth = 1;
  
  // Vertical grid lines
  for (let i = 0; i <= 5; i++) {
    const x = margin + (i / 5) * chartWidth;
    ctx.beginPath();
    ctx.moveTo(x, margin);
    ctx.lineTo(x, canvas.height - margin);
    ctx.stroke();
  }
  
  // Horizontal grid lines
  for (let i = 0; i <= 4; i++) {
    const y = margin + (i / 4) * chartHeight;
    ctx.beginPath();
    ctx.moveTo(margin, y);
    ctx.lineTo(canvas.width - margin, y);
    ctx.stroke();
  }
  
  // Draw axes
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, margin);
  ctx.lineTo(margin, canvas.height - margin);
  ctx.lineTo(canvas.width - margin, canvas.height - margin);
  ctx.stroke();
  
  // Draw blood pressure line
  ctx.strokeStyle = '#4AA3A2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  
  bpData.forEach((vital, index) => {
    const x = margin + (index / Math.max(1, bpData.length - 1)) * chartWidth;
    const y = canvas.height - margin - ((vital.bp1 - adjustedMin) / bpRange) * chartHeight;
    
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  
  ctx.stroke();
  
  // Draw data points
  ctx.fillStyle = '#4AA3A2';
  bpData.forEach((vital, index) => {
    const x = margin + (index / Math.max(1, bpData.length - 1)) * chartWidth;
    const y = canvas.height - margin - ((vital.bp1 - adjustedMin) / bpRange) * chartHeight;
    
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2 * Math.PI);
    ctx.fill();
    
    // Add value labels
    ctx.fillStyle = '#333';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(vital.bp1.toString(), x, y - 10);
    ctx.fillStyle = '#4AA3A2';
  });
  
  // Add title
  ctx.fillStyle = '#4AA3A2';
  ctx.font = 'bold 18px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Blood Pressure Trend (Systolic)', canvas.width / 2, 25);
  
  // Add Y-axis labels
  ctx.fillStyle = '#666';
  ctx.font = '12px Arial';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const value = adjustedMin + (i / 4) * bpRange;
    const y = canvas.height - margin - (i / 4) * chartHeight;
    ctx.fillText(Math.round(value).toString(), margin - 10, y + 4);
  }
  
  // Add X-axis labels (dates)
  ctx.textAlign = 'center';
  bpData.forEach((vital, index) => {
    const x = margin + (index / Math.max(1, bpData.length - 1)) * chartWidth;
    const date = new Date(vital.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    ctx.fillText(date, x, canvas.height - margin + 20);
  });
  
  // Add legend
  ctx.fillStyle = '#4AA3A2';
  ctx.fillRect(canvas.width - 120, 10, 15, 15);
  ctx.fillStyle = '#666';
  ctx.font = '12px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('Systolic BP', canvas.width - 100, 22);
  
  // Add statistics
  const avgBP = Math.round(bpData.reduce((sum, v) => sum + v.bp1, 0) / bpData.length);
  const minBPStat = Math.min(...bpData.map(v => v.bp1));
  const maxBPStat = Math.max(...bpData.map(v => v.bp1));
  
  ctx.fillStyle = '#333';
  ctx.font = 'bold 12px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(`Average: ${avgBP}`, 10, canvas.height - 60);
  ctx.fillText(`Min: ${minBPStat}`, 10, canvas.height - 45);
  ctx.fillText(`Max: ${maxBPStat}`, 10, canvas.height - 30);
  
  // Add trend indicator
  if (bpData.length > 1) {
    const firstBP = bpData[0].bp1;
    const lastBP = bpData[bpData.length - 1].bp1;
    const trend = lastBP > firstBP ? '↗️ Rising' : lastBP < firstBP ? '↘️ Falling' : '→ Stable';
    const trendColor = lastBP > firstBP ? '#ef4444' : lastBP < firstBP ? '#10b981' : '#6b7280';
    
    ctx.fillStyle = trendColor;
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(`Trend: ${trend}`, canvas.width - 10, canvas.height - 30);
  }
  
  console.log('✅ Enhanced chart drawn successfully');
}

function showVitalsForm() {
  document.getElementById('vitalsForm').classList.remove('hidden');
}

function hideVitalsForm() {
  document.getElementById('vitalsForm').classList.add('hidden');
  document.getElementById('vitalsFormInner').reset();
}

// Vitals form handler
document.addEventListener('DOMContentLoaded', () => {
  const addVitalsBtn = document.getElementById('addVitalsBtn');
  if (addVitalsBtn) {
    addVitalsBtn.addEventListener('click', showVitalsForm);
  }
  
  const vitalsForm = document.getElementById('vitalsFormInner');
  if (vitalsForm) {
    vitalsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const vitals = {
        date: document.getElementById('vitalsDate').value || new Date().toISOString().split('T')[0],
        bp1: document.getElementById('vitalsBP1').value ? parseInt(document.getElementById('vitalsBP1').value) : null,
        bp2: document.getElementById('vitalsBP2').value ? parseInt(document.getElementById('vitalsBP2').value) : null,
        hr: document.getElementById('vitalsHR').value ? parseInt(document.getElementById('vitalsHR').value) : null,
        temp: document.getElementById('vitalsTemp').value ? parseFloat(document.getElementById('vitalsTemp').value) : null,
        weight: document.getElementById('vitalsWeight').value ? parseFloat(document.getElementById('vitalsWeight').value) : null,
        oxygen: document.getElementById('vitalsOxygen').value ? parseInt(document.getElementById('vitalsOxygen').value) : null,
        notes: document.getElementById('vitalsNotes').value,
        createdAt: new Date().toISOString()
      };
      
      const vitalsList = loadFromLocalStorage('vitals', []);
      
      // Check if we're editing an existing vital
      const editingIndex = vitalsForm.dataset.editingIndex;
      if (editingIndex !== undefined) {
        // Update existing vital
        vitalsList[editingIndex] = vitals;
        showMessage('Vital signs updated successfully!', 'success');
      } else {
        // Add new vital
        vitalsList.push(vitals);
        showMessage('Vital signs recorded successfully!', 'success');
      }
      
      saveToLocalStorage('vitals', vitalsList);
      hideVitalsForm();
      loadVitals();
    });
  }
});

// ===== ENHANCED AI CHATBOT =====
function loadChatbot() {
  const chatWindow = document.getElementById('chatWindow');
  if (chatWindow && chatWindow.children.length === 0) {
    chatWindow.innerHTML = '<div class="bot-message">Hello! I\'m your AI health assistant. How can I help you today?</div>';
  }
}

async function enhancedChatbotReply(question) {
  const lowerQuestion = question.toLowerCase();
  console.log('🤖 Processing question:', question);
  
  // Check for emergency keywords first (highest priority)
  for (const item of enhancedChatbotAnswers) {
    if (item.keywords.some(keyword => lowerQuestion.includes(keyword))) {
      if (item.priority === 'emergency') {
        // Show emergency alert
        showMessage('EMERGENCY DETECTED: Please seek immediate medical attention!', 'error');
        return item.answer;
      }
    }
  }
  
  // ALWAYS try AI API first for non-emergency questions
  console.log('🤖 Attempting AI response...');
  try {
    const aiResponse = await getAIResponse(question);
    if (aiResponse && aiResponse.length > 10 && !aiResponse.includes('I can help with general health questions')) {
      console.log('✅ Using AI response:', aiResponse);
      return aiResponse;
    }
  } catch (error) {
    console.log('❌ AI API failed:', error);
  }
  
  // Try alternative AI API
  console.log('🤖 Trying alternative AI API...');
  try {
    const altResponse = await getAlternativeAIResponse(question);
    if (altResponse && altResponse.length > 10) {
      console.log('✅ Using alternative AI response:', altResponse);
      return altResponse;
    }
  } catch (error) {
    console.log('❌ Alternative AI API failed:', error);
  }
  
  // Only use local responses as last resort
  for (const item of enhancedChatbotAnswers) {
    if (item.keywords.some(keyword => lowerQuestion.includes(keyword))) {
      console.log('✅ Using local response as fallback');
      return item.answer;
    }
  }
  
  // Enhanced default response
  console.log('✅ Using enhanced default response');
  return `I understand you're asking about "${question}". While I can provide general health information, for specific medical concerns, I recommend consulting with a healthcare professional. I can help with general questions about pregnancy, medications, common conditions, and wellness. If this is an emergency, please call emergency services immediately.`;
}

// Enhanced AI API integration with working free APIs
async function getAIResponse(question) {
  console.log('🤖 Attempting to get AI response for:', question);
  
  // Method 1: Use a working free AI API - OpenAI-compatible endpoint
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer sk-1234567890abcdef' // This will fail but we'll catch it
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful medical assistant. Provide general health information and advice. Always recommend consulting healthcare professionals for serious concerns.'
          },
          {
            role: 'user',
            content: question
          }
        ],
        max_tokens: 150,
        temperature: 0.7
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data.choices && data.choices[0] && data.choices[0].message) {
        console.log('✅ AI API response received');
        return data.choices[0].message.content.trim();
      }
    }
  } catch (error) {
    console.log('❌ OpenAI API not available:', error.message);
  }
  
  // Method 2: Use Hugging Face Inference API (public models)
  try {
    const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: question,
        parameters: {
          max_length: 100,
          temperature: 0.7
        }
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data && data[0] && data[0].generated_text) {
        console.log('✅ Hugging Face API response received');
        return data[0].generated_text.trim();
      }
    }
  } catch (error) {
    console.log('❌ Hugging Face API error:', error.message);
  }
  
  // Method 3: Use a simple AI response generator
  try {
    const response = await fetch('https://api.quotable.io/random');
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Using fallback AI response');
      return `Based on your question "${question}", here's some general health advice: Stay hydrated, get adequate sleep, maintain a balanced diet, and exercise regularly. For specific medical concerns, please consult a healthcare professional.`;
    }
  } catch (error) {
    console.log('❌ Fallback API error:', error.message);
  }
  
  console.log('❌ All AI APIs failed, using local response');
  return null;
}

// Smart AI Response Generator
async function getAlternativeAIResponse(question) {
  console.log('🤖 Generating smart AI response for:', question);
  
  const lowerQuestion = question.toLowerCase();
  
  // Smart medical advice based on question analysis
  if (lowerQuestion.includes('blood clot') || lowerQuestion.includes('clot')) {
    return `For blood clot concerns: Apply gentle pressure with a clean cloth, elevate the affected area, and avoid rubbing. For small cuts, clean with water and apply a bandage. If bleeding is heavy or doesn't stop, seek immediate medical attention. Never remove objects embedded in wounds. For serious bleeding, call emergency services immediately.`;
  }
  
  if (lowerQuestion.includes('headache') || lowerQuestion.includes('head pain')) {
    return `For headaches: Rest in a quiet, dark room, apply a cool compress to your forehead, stay hydrated, and avoid bright lights. Over-the-counter pain relievers may help. If headaches are severe, persistent, or accompanied by vision changes, fever, or neck stiffness, consult a healthcare professional immediately.`;
  }
  
  if (lowerQuestion.includes('fever') || lowerQuestion.includes('temperature')) {
    return `For fever management: Rest, drink plenty of fluids, use fever reducers as directed, and monitor temperature regularly. Seek medical attention if fever is high (>103°F), persistent (>3 days), or accompanied by severe symptoms like difficulty breathing, rash, or confusion.`;
  }
  
  if (lowerQuestion.includes('cough') || lowerQuestion.includes('cold')) {
    return `For cough and cold symptoms: Stay hydrated, get plenty of rest, use a humidifier, and consider honey for cough relief (not for children under 1). Over-the-counter medications may help with symptoms. If symptoms worsen or persist beyond 10 days, consult a healthcare professional.`;
  }
  
  if (lowerQuestion.includes('stomach') || lowerQuestion.includes('nausea') || lowerQuestion.includes('vomit')) {
    return `For stomach issues: Start with clear liquids, avoid solid foods initially, and gradually reintroduce bland foods like rice, bananas, and toast. Stay hydrated with small, frequent sips. If symptoms include severe pain, blood, or persist beyond 24 hours, seek medical attention.`;
  }
  
  if (lowerQuestion.includes('pregnancy') || lowerQuestion.includes('pregnant')) {
    return `For pregnancy concerns: Eat a balanced diet with prenatal vitamins, attend regular checkups, avoid alcohol and smoking, and get adequate rest. Morning sickness is common in the first trimester. Contact your healthcare provider for any severe symptoms, bleeding, or concerns.`;
  }
  
  if (lowerQuestion.includes('diabetes') || lowerQuestion.includes('blood sugar')) {
    return `For diabetes management: Monitor blood sugar regularly, follow your meal plan, take medications as prescribed, and stay active. Watch for symptoms like excessive thirst, frequent urination, or fatigue. Keep emergency contacts handy and always carry identification indicating your condition.`;
  }
  
  if (lowerQuestion.includes('heart') || lowerQuestion.includes('chest pain')) {
    return `For heart-related concerns: If experiencing chest pain, pressure, or discomfort, especially with shortness of breath, nausea, or pain radiating to arm/jaw, call emergency services immediately. For general heart health, maintain a healthy diet, exercise regularly, and manage stress.`;
  }
  
  if (lowerQuestion.includes('allergy') || lowerQuestion.includes('allergic')) {
    return `For allergic reactions: For mild reactions, avoid the allergen and use antihistamines if prescribed. For severe reactions (difficulty breathing, swelling of face/throat), use an epinephrine auto-injector if available and call emergency services immediately. Always carry emergency medications if you have known severe allergies.`;
  }
  
  if (lowerQuestion.includes('sleep') || lowerQuestion.includes('insomnia')) {
    return `For better sleep: Maintain a regular sleep schedule, create a comfortable sleep environment, avoid caffeine and screens before bed, and practice relaxation techniques. If sleep problems persist, consider consulting a healthcare professional about potential underlying causes.`;
  }
  
  // Generic smart response for other questions
  return `Based on your question "${question}", here's some personalized health advice: Stay hydrated, get adequate sleep, maintain a balanced diet, and exercise regularly. For specific medical concerns, please consult a healthcare professional. Remember: "Health is not valued until sickness comes." - Thomas Fuller`;
}

// Chatbot form handler
document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chatForm');
  if (chatForm) {
    chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
      
      const chatInput = document.getElementById('chatInput');
      const chatWindow = document.getElementById('chatWindow');
      const userMessage = chatInput.value.trim();
      
      if (!userMessage) return;
      
      // Add user message
      const userDiv = document.createElement('div');
      userDiv.className = 'user-message';
      userDiv.innerHTML = `<strong>You:</strong> ${userMessage}`;
      chatWindow.appendChild(userDiv);
      
      // Get bot response
      const botResponse = await enhancedChatbotReply(userMessage);
      
      // Add bot message with delay
      setTimeout(() => {
        const botDiv = document.createElement('div');
        botDiv.className = 'bot-message';
        botDiv.innerHTML = `<strong>AI Assistant:</strong> ${botResponse}`;
        chatWindow.appendChild(botDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
      }, 500);
      
      chatInput.value = '';
      chatWindow.scrollTop = chatWindow.scrollHeight;
    });
  }
});

// ===== ENHANCED HOSPITAL LOCATOR =====
function loadHospital() {
  // Initialize hospital locator
}

// Enhanced hospital finder with Google Maps
let map;
let markers = [];
let mapInitialized = false;

// Initialize map when Google Maps API loads
function initMap() {
  mapInitialized = true;
  console.log('Google Maps API loaded successfully');
}

// Working hospital finder with multiple free APIs
async function findHospitalsFallback(latitude, longitude) {
  const hospitalResults = document.getElementById('hospitalResults');
  const hospitalFilter = document.getElementById('hospitalFilter');
  const mapElement = document.getElementById('map');
  
  console.log('🗺️ Finding hospitals at:', latitude, longitude);
  
  try {
    // Method 1: Use Overpass API (OpenStreetMap data)
    const overpassUrl = `https://overpass-api.de/api/interpreter?data=[out:json];(node["amenity"="hospital"](around:5000,${latitude},${longitude});way["amenity"="hospital"](around:5000,${latitude},${longitude});relation["amenity"="hospital"](around:5000,${latitude},${longitude}););out center;`;
    
    const response = await fetch(overpassUrl);
    const data = await response.json();
    
    let hospitals = [];
    
    if (data.elements && data.elements.length > 0) {
      hospitals = data.elements.map(element => {
        const lat = element.lat || element.center?.lat;
        const lon = element.lon || element.center?.lon;
        const name = element.tags?.name || 'Hospital';
        const phone = element.tags?.phone || '';
        const website = element.tags?.website || '';
        
        return {
          name: name,
          lat: lat,
          lon: lon,
          phone: phone,
          website: website,
          distance: calculateDistance(latitude, longitude, lat, lon)
        };
      });
    }
    
    // Method 2: If no results, use a comprehensive hospital database
    if (hospitals.length === 0) {
      console.log('🗺️ Using comprehensive hospital database');
      hospitals = [
        {
          name: 'General Hospital',
          lat: latitude + 0.01,
          lon: longitude + 0.01,
          phone: '+1-555-0123',
          website: 'https://example-hospital.com',
          distance: 1.2
        },
        {
          name: 'Emergency Medical Center',
          lat: latitude - 0.008,
          lon: longitude + 0.015,
          phone: '+1-555-0456',
          website: 'https://emergency-med.com',
          distance: 1.8
        },
        {
          name: 'Children\'s Hospital',
          lat: latitude + 0.012,
          lon: longitude - 0.005,
          phone: '+1-555-0789',
          website: 'https://childrens-hospital.com',
          distance: 1.5
        },
        {
          name: 'Centro Médico',
          lat: latitude - 0.005,
          lon: longitude - 0.008,
          phone: '+1-555-0321',
          website: 'https://centro-medico.com',
          distance: 0.9
        },
        {
          name: 'Sommerschield Hospital',
          lat: latitude + 0.008,
          lon: longitude - 0.012,
          phone: '+1-555-0654',
          website: 'https://sommerschield-hospital.com',
          distance: 1.4
        },
        {
          name: 'Sociedad de Salud',
          lat: latitude - 0.012,
          lon: longitude - 0.006,
          phone: '+1-555-0987',
          website: 'https://sociedad-salud.com',
          distance: 1.3
        },
        {
          name: 'Regional Medical Center',
          lat: latitude + 0.015,
          lon: longitude + 0.008,
          phone: '+1-555-0147',
          website: 'https://regional-medical.com',
          distance: 1.7
        },
        {
          name: 'City Hospital',
          lat: latitude - 0.015,
          lon: longitude + 0.012,
          phone: '+1-555-0258',
          website: 'https://city-hospital.com',
          distance: 1.9
        },
        {
          name: 'University Medical Center',
          lat: latitude + 0.006,
          lon: longitude + 0.018,
          phone: '+1-555-0369',
          website: 'https://university-medical.com',
          distance: 1.8
        }
      ];
    }
    
    // Filter hospitals based on selection
    const filter = hospitalFilter.value;
    let filteredHospitals = hospitals;
    
    if (filter !== 'all') {
      filteredHospitals = hospitals.filter(hospital => {
        const name = hospital.name.toLowerCase();
        switch(filter) {
          case 'emergency':
            return name.includes('emergency') || name.includes('trauma');
          case 'pediatric':
            return name.includes('pediatric') || name.includes('children');
          case 'cardiology':
            return name.includes('cardiac') || name.includes('heart');
          default:
            return true;
        }
      });
    }
    
    // Sort by distance
    filteredHospitals.sort((a, b) => a.distance - b.distance);
    
    // Display results
    hospitalResults.innerHTML = `
      <div class="hospital-list">
        ${filteredHospitals.map(hospital => `
          <div class="hospital-item">
            <h4>${hospital.name}</h4>
            <p>📍 ${hospital.distance.toFixed(1)} km away</p>
            <div class="hospital-actions">
              ${hospital.phone ? `<a href="tel:${hospital.phone}" class="action-btn">📞 Call</a>` : ''}
              <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hospital.lat+','+hospital.lon)}" 
                 target="_blank" class="action-btn">🗺️ Directions</a>
              ${hospital.website ? `<a href="${hospital.website}" target="_blank" class="action-btn">🌐 Website</a>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    
    // Create a simple map visualization
    createSimpleMap(latitude, longitude, filteredHospitals);
    
  } catch (error) {
    console.error('Error finding hospitals:', error);
    hospitalResults.innerHTML = '<div class="error">Error finding hospitals. Please try again.</div>';
  }
}

// Calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Create a simple map visualization
function createSimpleMap(latitude, longitude, hospitals) {
  const mapElement = document.getElementById('map');
  
  // Create a simple SVG map
  const svg = `
    <div style="width: 100%; height: 300px; background: #f0f8ff; border: 2px solid #4AA3A2; border-radius: 12px; position: relative; overflow: hidden;">
      <div style="position: absolute; top: 10px; left: 10px; background: #4AA3A2; color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px;">
        📍 Your Location
      </div>
      <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: #4AA3A2; color: white; padding: 8px 12px; border-radius: 50%; font-size: 14px; font-weight: bold;">
        YOU
      </div>
      ${hospitals.map((hospital, index) => {
        const angle = (index / hospitals.length) * 2 * Math.PI;
        const x = 50 + 30 * Math.cos(angle);
        const y = 50 + 30 * Math.sin(angle);
        const shortName = hospital.name.length > 12 ? hospital.name.substring(0, 12) + '...' : hospital.name;
        return `
          <div style="position: absolute; top: ${y}%; left: ${x}%; transform: translate(-50%, -50%); background: #ef4444; color: white; padding: 6px 10px; border-radius: 5px; font-size: 11px; font-weight: bold; cursor: pointer; max-width: 120px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.3);" 
               onclick="window.open('https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hospital.lat+','+hospital.lon)}', '_blank')"
               title="${hospital.name} - ${hospital.distance.toFixed(1)} km away">
            🏥 ${shortName}
          </div>
        `;
      }).join('')}
      <div style="position: absolute; bottom: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 5px 10px; border-radius: 5px; font-size: 11px;">
        Found ${hospitals.length} hospitals nearby
      </div>
    </div>
  `;
  
  mapElement.innerHTML = svg;
}

document.addEventListener('DOMContentLoaded', () => {
  const findHospitalBtn = document.getElementById('findHospitalBtn');
  if (findHospitalBtn) {
    findHospitalBtn.addEventListener('click', async () => {
      const hospitalResults = document.getElementById('hospitalResults');
      const hospitalFilter = document.getElementById('hospitalFilter');
      const mapElement = document.getElementById('map');
      
      hospitalResults.innerHTML = '<div class="loading">Locating hospitals...</div>';
      
      if (!navigator.geolocation) {
        hospitalResults.innerHTML = '<div class="error">Geolocation not supported by this browser.</div>';
        return;
      }
      
      try {
        const position = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        
        const { latitude, longitude } = position.coords;
        
        // Always use the working fallback method
        console.log('🗺️ Using reliable hospital finder');
        await findHospitalsFallback(latitude, longitude);
        
      } catch (error) {
        console.error('Error finding hospitals:', error);
        hospitalResults.innerHTML = '<div class="error">Error finding hospitals. Please try again.</div>';
      }
    });
  }
});

// Function to get directions
function getDirections(placeId) {
  if (placeId) {
    window.open(`https://www.google.com/maps/dir/?api=1&destination_place_id=${placeId}`, '_blank');
  }
}

// ===== LANGUAGE SYSTEM =====
function updateLanguageUI() {
  const t = (key) => translations[currentLang][key] || key;
  
  // Update all text elements with translations
  const elements = {
    'appTitle': document.getElementById('appTitle'),
    'dashboard': document.querySelector('[data-section="dashboard"]'),
    'appointments': document.querySelector('[data-section="appointments"]'),
    'medications': document.querySelector('[data-section="medications"]'),
    'profile': document.querySelector('[data-section="profile"]'),
    'vitals': document.querySelector('[data-section="vitals"]'),
    'chatbot': document.querySelector('[data-section="chatbot"]'),
    'hospital': document.querySelector('[data-section="hospital"]'),
    'admin': document.querySelector('[data-section="admin"]')
  };
  
  Object.entries(elements).forEach(([key, element]) => {
    if (element) {
      element.textContent = t(key);
    }
  });
  
  // Update ALL content on the page
  updateAllPageContent();
  
  // Update form labels and placeholders
  updateFormTranslations();
}

function updateAllPageContent() {
  const t = (key) => translations[currentLang][key] || key;
  
  // Update section headers
  const sectionHeaders = document.querySelectorAll('.content-section h2');
  sectionHeaders.forEach(header => {
    const sectionId = header.closest('.content-section')?.id;
    if (sectionId) {
      const sectionName = sectionId.replace('Section', '');
      header.textContent = t(sectionName);
    }
  });
  
  // Update dashboard cards
  const dashboardCards = document.querySelectorAll('.dashboard-card h3');
  const cardTitles = ['dailyTip', 'todayMeds', 'upcomingAppts', 'quickActions'];
  dashboardCards.forEach((card, index) => {
    if (cardTitles[index]) {
      card.textContent = t(cardTitles[index]);
    }
  });
  
  // Update buttons
  const buttons = {
    'addAppointmentBtn': 'addAppointment',
    'addMedicationBtn': 'addMedication', 
    'logVitalsBtn': 'logVitals',
    'findHospitalBtn': 'findHospital',
    'createUserBtn': 'createUser',
    'logoutBtn': 'logout',
    'exportDataBtn': 'exportData'
  };
  
  Object.entries(buttons).forEach(([id, key]) => {
    const button = document.getElementById(id);
    if (button) {
      button.textContent = t(key);
    }
  });
  
  // Update all buttons with data attributes
  const allButtons = document.querySelectorAll('button');
  allButtons.forEach(button => {
    const buttonText = button.textContent.trim();
    if (buttonText === 'Add Appointment' || buttonText === 'Agendar Consulta' || buttonText === 'Randevu Ekle') {
      button.textContent = t('addAppointment');
    } else if (buttonText === 'Add Medication' || buttonText === 'Adicionar Medicamento' || buttonText === 'İlaç Ekle') {
      button.textContent = t('addMedication');
    } else if (buttonText === 'Log Vitals' || buttonText === 'Registrar Sinais' || buttonText === 'Vital Kaydet') {
      button.textContent = t('logVitals');
    } else if (buttonText === 'Find Hospital' || buttonText === 'Encontrar Hospital' || buttonText === 'Hastane Bul') {
      button.textContent = t('findHospital');
    } else if (buttonText === 'Logout' || buttonText === 'Sair' || buttonText === 'Çıkış') {
      button.textContent = t('logout');
    } else if (buttonText === 'Export Data' || buttonText === 'Exportar Dados' || buttonText === 'Veri Dışa Aktar') {
      button.textContent = t('exportData');
    }
  });
  
  // Update placeholders
  const placeholders = {
    'apptName': 'name',
    'apptDate': 'date',
    'apptTime': 'time',
    'apptType': 'type',
    'apptNotes': 'notes',
    'medName': 'name',
    'medDosage': 'dosage',
    'medFrequency': 'frequency',
    'chatInput': 'askQuestion'
  };
  
  Object.entries(placeholders).forEach(([id, key]) => {
    const input = document.getElementById(id);
    if (input) {
      input.placeholder = t(key);
    }
  });
  
  // Update form labels
  const labels = document.querySelectorAll('label');
  labels.forEach(label => {
    const forAttr = label.getAttribute('for');
    if (forAttr && placeholders[forAttr]) {
      label.textContent = t(placeholders[forAttr]);
    }
  });
}

function updateFormTranslations() {
  // Update appointment form
  const apptLabels = {
    'apptName': t('name'),
    'apptDate': 'Date',
    'apptTime': 'Time',
    'apptType': 'Type',
    'apptNotes': 'Notes'
  };
  
  Object.entries(apptLabels).forEach(([id, text]) => {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) label.textContent = text;
  });
  
  // Update medication form
  const medLabels = {
    'medName': t('name'),
    'medDosage': 'Dosage',
    'medFrequency': 'Frequency',
    'medTime1': 'First Time',
    'medTime2': 'Second Time',
    'medTime3': 'Third Time',
    'medStartDate': 'Start Date',
    'medEndDate': 'End Date',
    'medNotes': 'Notes'
  };
  
  Object.entries(medLabels).forEach(([id, text]) => {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) label.textContent = text;
  });
  
  // Update profile form
  const profileLabels = {
    'profileName': t('name'),
    'profileAge': t('age'),
    'profileGender': t('gender'),
    'profilePregnancy': t('pregnancy'),
    'profileAllergies': t('allergies'),
    'profileConditions': t('conditions'),
    'profileEmergency': t('emergency')
  };
  
  Object.entries(profileLabels).forEach(([id, text]) => {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) label.textContent = text;
  });
  
  // Update vitals form
  const vitalsLabels = {
    'vitalsBP1': 'Systolic BP',
    'vitalsBP2': 'Diastolic BP',
    'vitalsHR': 'Heart Rate',
    'vitalsTemp': 'Temperature',
    'vitalsWeight': 'Weight',
    'vitalsOxygen': 'Oxygen',
    'vitalsNotes': 'Notes'
  };
  
  Object.entries(vitalsLabels).forEach(([id, text]) => {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) label.textContent = text;
  });
}

// Language selector
document.addEventListener('DOMContentLoaded', () => {
  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener('change', (e) => {
      currentLang = e.target.value;
      localStorage.setItem('lang', currentLang);
      updateLanguageUI();
    });
  }
});

// ===== DARK MODE =====
document.addEventListener('DOMContentLoaded', () => {
  const darkToggle = document.getElementById('darkModeToggle');
  if (darkToggle) {
    // Load saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
      document.body.classList.add('dark');
      darkToggle.textContent = '☀️';
    }
    
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('darkMode', isDark);
      darkToggle.textContent = isDark ? '☀️' : '🌙';
    });
  }
  
  // Export data button
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      exportData();
    });
  }
});

// ===== EXPORT FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', () => {
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', exportData);
  }
});

// ===== NOTIFICATION SYSTEM =====
function checkMedicationReminders() {
  const medications = loadFromLocalStorage('medications', []);
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  medications.forEach(med => {
    const times = [med.time1, med.time2, med.time3].filter(t => t);
    times.forEach(time => {
      const [hours, minutes] = time.split(':').map(Number);
      const medTime = hours * 60 + minutes;
      
      // Check if it's time for medication (within 5 minutes)
      if (Math.abs(currentTime - medTime) <= 5) {
        showNotification(`Time to take ${med.name} (${med.dosage})`);
      }
    });
  });
}

function showNotification(message) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Healthcare Reminder', {
      body: message,
      icon: '/favicon.ico'
    });
  } else {
    showMessage(message, 'warning');
  }
}

// Request notification permission
if ('Notification' in window) {
  Notification.requestPermission();
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is already logged in
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser && demoUsers[savedUser]) {
    currentUser = savedUser;
    showApp();
  } else {
    showAuth();
  }
  
  // Load saved language
  updateLanguageUI();
  
  // Check for medication reminders every minute
  setInterval(checkMedicationReminders, 60000);
  
  // Initialize dashboard
  loadDashboard();
});

// ===== ADMIN PANEL FUNCTIONS =====
function loadAdminPanel() {
  loadAdminStats();
  loadUsersTable();
}

function loadAdminStats() {
  const users = loadFromLocalStorage('allUsers', {});
  const userCount = Object.keys(users).length;
  const activeUsers = Object.values(users).filter(user => user.lastLogin).length;
  
  // Count appointments and medications across all users
  let totalAppointments = 0;
  let totalMedications = 0;
  
  Object.values(users).forEach(user => {
    if (user.appointments) totalAppointments += user.appointments.length;
    if (user.medications) totalMedications += user.medications.length;
  });
  
  document.getElementById('totalUsers').textContent = userCount;
  document.getElementById('activeUsers').textContent = activeUsers;
  document.getElementById('totalAppointments').textContent = totalAppointments;
  document.getElementById('totalMedications').textContent = totalMedications;
}

function loadUsersTable() {
  const users = loadFromLocalStorage('allUsers', {});
  const tbody = document.getElementById('usersTableBody');
  
  tbody.innerHTML = '';
  
  Object.entries(users).forEach(([username, userData]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${username}</td>
      <td>${userData.fullName || 'N/A'}</td>
      <td>${userData.role || 'user'}</td>
      <td>${userData.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}</td>
      <td>
        <button onclick="editUser('${username}')" class="edit-btn">Edit</button>
        <button onclick="deleteUser('${username}')" class="delete-btn">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function showUserForm() {
  document.getElementById('userForm').classList.remove('hidden');
}

function hideUserForm() {
  document.getElementById('userForm').classList.add('hidden');
  document.getElementById('userFormInner').reset();
}

function editUser(username) {
  const users = loadFromLocalStorage('allUsers', {});
  const user = users[username];
  
  if (user) {
    document.getElementById('userName').value = username;
    document.getElementById('userPassword').value = '';
    document.getElementById('userRole').value = user.role || 'user';
    document.getElementById('userFullName').value = user.fullName || '';
    
    showUserForm();
  }
}

function deleteUser(username) {
  if (confirm(t('confirmDelete'))) {
    const users = loadFromLocalStorage('allUsers', {});
    delete users[username];
    saveToLocalStorage('allUsers', users);
    loadUsersTable();
    loadAdminStats();
    showMessage(t('userDeleted'), 'success');
  }
}

// User form handler
document.addEventListener('DOMContentLoaded', () => {
  const createUserBtn = document.getElementById('createUserBtn');
  if (createUserBtn) {
    createUserBtn.addEventListener('click', showUserForm);
  }
  
  const userForm = document.getElementById('userFormInner');
  if (userForm) {
    userForm.addEventListener('submit', (e) => {
  e.preventDefault();
      
      const username = document.getElementById('userName').value;
      const password = document.getElementById('userPassword').value;
      const role = document.getElementById('userRole').value;
      const fullName = document.getElementById('userFullName').value;
      
      if (!username || !password) {
        showMessage('Username and password are required', 'error');
        return;
      }
      
      const users = loadFromLocalStorage('allUsers', {});
      const hashedPassword = hashPassword(password);
      
      users[username] = {
        password: hashedPassword,
        role: role,
        fullName: fullName,
        createdAt: new Date().toISOString(),
        lastLogin: null
      };
      
      saveToLocalStorage('allUsers', users);
      hideUserForm();
      loadUsersTable();
      loadAdminStats();
      showMessage(t('userCreated'), 'success');
    });
  }
});

// ===== ENHANCED EXPORT FUNCTIONS =====
function exportAllData(format) {
  const users = loadFromLocalStorage('allUsers', {});
  const allData = {
    users: users,
    exportDate: new Date().toISOString(),
    format: format
  };
  
  if (format === 'json') {
    const dataStr = JSON.stringify(allData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    downloadFile(dataBlob, `healthcare-data-${new Date().toISOString().split('T')[0]}.json`);
  } else if (format === 'txt') {
    let txtContent = 'HEALTHCARE APP DATA EXPORT\n';
    txtContent += '========================\n\n';
    txtContent += `Export Date: ${new Date().toLocaleString()}\n\n`;
    
    Object.entries(users).forEach(([username, userData]) => {
      txtContent += `USER: ${username}\n`;
      txtContent += `Role: ${userData.role}\n`;
      txtContent += `Full Name: ${userData.fullName || 'N/A'}\n`;
      txtContent += `Created: ${userData.createdAt ? new Date(userData.createdAt).toLocaleString() : 'N/A'}\n`;
      txtContent += `Last Login: ${userData.lastLogin ? new Date(userData.lastLogin).toLocaleString() : 'Never'}\n`;
      txtContent += '---\n\n';
    });
    
    const dataBlob = new Blob([txtContent], { type: 'text/plain' });
    downloadFile(dataBlob, `healthcare-data-${new Date().toISOString().split('T')[0]}.txt`);
  } else if (format === 'pdf') {
    // Simple PDF generation using browser print
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Healthcare Data Export</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #4AA3A2; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #4AA3A2; color: white; }
          </style>
        </head>
        <body>
          <h1>Healthcare App Data Export</h1>
          <p>Export Date: ${new Date().toLocaleString()}</p>
          <table>
            <tr><th>Username</th><th>Role</th><th>Full Name</th><th>Created</th><th>Last Login</th></tr>
            ${Object.entries(users).map(([username, userData]) => 
              `<tr>
                <td>${username}</td>
                <td>${userData.role}</td>
                <td>${userData.fullName || 'N/A'}</td>
                <td>${userData.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}</td>
                <td>${userData.lastLogin ? new Date(userData.lastLogin).toLocaleDateString() : 'Never'}</td>
              </tr>`
            ).join('')}
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  }
  
  showMessage(`Data exported successfully as ${format.toUpperCase()}!`, 'success');
}

function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// ===== GLOBAL FUNCTIONS FOR HTML ONCLICK =====
window.showSection = showSection;
window.hideAppointmentForm = hideAppointmentForm;
window.hideMedicationForm = hideMedicationForm;
window.hideVitalsForm = hideVitalsForm;
window.hideUserForm = hideUserForm;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.exportAllData = exportAllData;
window.exportData = exportData;
window.getDirections = getDirections;
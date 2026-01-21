// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const patientForm = document.getElementById('patientForm');
const editForm = document.getElementById('editForm');
const editModal = document.getElementById('editModal');
const closeBtn = document.querySelector('.close');
const searchFirstNameBtn = document.getElementById('searchFirstNameBtn');
const searchLastNameBtn = document.getElementById('searchLastNameBtn');
const statusFilterBtn = document.getElementById('statusFilterBtn');
const refreshBtn = document.getElementById('refreshBtn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadDashboard();
});

// Initialize event listeners
function initializeEventListeners() {
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Form submissions
    patientForm.addEventListener('submit', handleAddPatient);
    editForm.addEventListener('submit', handleUpdatePatient);

    // Search buttons
    searchFirstNameBtn.addEventListener('click', handleSearchFirstName);
    searchLastNameBtn.addEventListener('click', handleSearchLastName);
    statusFilterBtn.addEventListener('click', handleStatusFilter);
    refreshBtn.addEventListener('click', loadAllPatients);

    // Modal close button
    closeBtn.addEventListener('click', closeEditModal);
    window.addEventListener('click', handleModalClick);
}

// Navigation handler
function handleNavigation(e) {
    e.preventDefault();
    const section = e.target.dataset.section;
    
    // Update active nav link
    navLinks.forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');
    
    // Show active section
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(section).classList.add('active');
    
    // Load section-specific data
    if (section === 'patients') {
        loadAllPatients();
    } else if (section === 'home') {
        loadDashboard();
    }
}

// Load dashboard
async function loadDashboard() {
    try {
        const patients = await PatientAPI.getAllPatients();
        const activePatients = patients.filter(p => p.status === 'Active').length;
        
        document.getElementById('totalPatients').textContent = patients.length;
        document.getElementById('activePatients').textContent = activePatients;
    } catch (error) {
        showAlert('Error loading dashboard', 'danger');
    }
}

// Load all patients
async function loadAllPatients() {
    try {
        const patients = await PatientAPI.getAllPatients();
        displayPatients(patients, 'patientsList');
    } catch (error) {
        showAlert('Error loading patients', 'danger');
    }
}

// Display patients in table
function displayPatients(patients, tableBodyId) {
    const tbody = document.getElementById(tableBodyId);
    tbody.innerHTML = '';
    
    if (patients.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">No patients found</td></tr>';
        return;
    }
    
    patients.forEach(patient => {
        const row = createPatientRow(patient);
        tbody.appendChild(row);
    });
}

// Create patient table row
function createPatientRow(patient) {
    const row = document.createElement('tr');
    
    const dateOfBirth = new Date(patient.dateOfBirth).toLocaleDateString();
    
    row.innerHTML = `
        <td>${patient.id}</td>
        <td>${patient.firstName} ${patient.lastName}</td>
        <td>${patient.email}</td>
        <td>${patient.phone}</td>
        <td>${patient.gender || '-'}</td>
        <td>${patient.bloodType || '-'}</td>
        <td><span class="status-badge status-${patient.status.toLowerCase()}">${patient.status}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn btn-primary btn-small" onclick="openEditModal(${patient.id})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deletePatient(${patient.id})">Delete</button>
                <button class="btn btn-secondary btn-small" onclick="viewDetails(${patient.id})">View</button>
            </div>
        </td>
    `;
    
    return row;
}

// Handle add patient
async function handleAddPatient(e) {
    e.preventDefault();
    
    const patientData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        gender: document.getElementById('gender').value,
        dateOfBirth: document.getElementById('dateOfBirth').value,
        address: document.getElementById('address').value,
        emergencyContact: document.getElementById('emergencyContact').value,
        bloodType: document.getElementById('bloodType').value,
        medicalHistory: document.getElementById('medicalHistory').value
    };
    
    try {
        await PatientAPI.addPatient(patientData);
        showAlert('Patient added successfully!', 'success');
        patientForm.reset();
        loadAllPatients();
        
        // Switch to patients section
        document.querySelector('[data-section="patients"]').click();
    } catch (error) {
        showAlert('Error adding patient: ' + error.message, 'danger');
    }
}

// Open edit modal
async function openEditModal(id) {
    try {
        const patient = await PatientAPI.getPatientById(id);
        
        document.getElementById('editPatientId').value = patient.id;
        document.getElementById('editFirstName').value = patient.firstName;
        document.getElementById('editLastName').value = patient.lastName;
        document.getElementById('editEmail').value = patient.email;
        document.getElementById('editPhone').value = patient.phone;
        document.getElementById('editStatus').value = patient.status;
        
        editModal.classList.add('show');
    } catch (error) {
        showAlert('Error loading patient details', 'danger');
    }
}

// Close edit modal
function closeEditModal() {
    editModal.classList.remove('show');
}

// Handle modal click
function handleModalClick(e) {
    if (e.target === editModal) {
        closeEditModal();
    }
}

// Handle update patient
async function handleUpdatePatient(e) {
    e.preventDefault();
    
    const id = document.getElementById('editPatientId').value;
    const patientData = {
        firstName: document.getElementById('editFirstName').value,
        lastName: document.getElementById('editLastName').value,
        email: document.getElementById('editEmail').value,
        phone: document.getElementById('editPhone').value,
        status: document.getElementById('editStatus').value
    };
    
    try {
        await PatientAPI.updatePatient(id, patientData);
        showAlert('Patient updated successfully!', 'success');
        closeEditModal();
        loadAllPatients();
    } catch (error) {
        showAlert('Error updating patient: ' + error.message, 'danger');
    }
}

// Delete patient
async function deletePatient(id) {
    if (confirm('Are you sure you want to delete this patient?')) {
        try {
            await PatientAPI.deletePatient(id);
            showAlert('Patient deleted successfully!', 'success');
            loadAllPatients();
        } catch (error) {
            showAlert('Error deleting patient: ' + error.message, 'danger');
        }
    }
}

// View patient details
async function viewDetails(id) {
    try {
        const patient = await PatientAPI.getPatientById(id);
        const details = `
Patient ID: ${patient.id}
Name: ${patient.firstName} ${patient.lastName}
Email: ${patient.email}
Phone: ${patient.phone}
Gender: ${patient.gender}
Date of Birth: ${new Date(patient.dateOfBirth).toLocaleDateString()}
Address: ${patient.address || 'N/A'}
Blood Type: ${patient.bloodType || 'N/A'}
Emergency Contact: ${patient.emergencyContact || 'N/A'}
Status: ${patient.status}
Medical History: ${patient.medicalHistory || 'N/A'}
        `;
        alert(details);
    } catch (error) {
        showAlert('Error loading patient details', 'danger');
    }
}

// Search by first name
async function handleSearchFirstName() {
    const firstName = document.getElementById('searchFirstName').value.trim();
    if (!firstName) {
        showAlert('Please enter a first name to search', 'info');
        return;
    }
    
    try {
        const results = await PatientAPI.searchByFirstName(firstName);
        displayPatients(results, 'searchResultsList');
    } catch (error) {
        showAlert('Error searching patients: ' + error.message, 'danger');
    }
}

// Search by last name
async function handleSearchLastName() {
    const lastName = document.getElementById('searchLastName').value.trim();
    if (!lastName) {
        showAlert('Please enter a last name to search', 'info');
        return;
    }
    
    try {
        const results = await PatientAPI.searchByLastName(lastName);
        displayPatients(results, 'searchResultsList');
    } catch (error) {
        showAlert('Error searching patients: ' + error.message, 'danger');
    }
}

// Filter by status
async function handleStatusFilter() {
    const status = document.getElementById('statusFilter').value.trim();
    if (!status) {
        showAlert('Please select a status to filter', 'info');
        return;
    }
    
    try {
        const results = await PatientAPI.getPatientsByStatus(status);
        displayPatients(results, 'searchResultsList');
    } catch (error) {
        showAlert('Error filtering patients: ' + error.message, 'danger');
    }
}

// Show alert message
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} show`;
    alertDiv.textContent = message;
    
    // Insert at top of body
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Add CSS for status badges
const style = document.createElement('style');
style.textContent = `
    .status-badge {
        padding: 0.35rem 0.75rem;
        border-radius: 20px;
        font-size: 0.875rem;
        font-weight: 500;
        display: inline-block;
    }
    
    .status-active {
        background-color: #d4edda;
        color: #155724;
    }
    
    .status-discharged {
        background-color: #e2e3e5;
        color: #383d41;
    }
    
    .status-pending {
        background-color: #fff3cd;
        color: #856404;
    }
`;
document.head.appendChild(style);

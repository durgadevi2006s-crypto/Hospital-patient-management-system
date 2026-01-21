// API Configuration
const API_BASE_URL = 'http://localhost:8080/api/patients';

// API Class for handling all HTTP requests
class PatientAPI {
    
    // Get all patients
    static async getAllPatients() {
        try {
            const response = await fetch(`${API_BASE_URL}`);
            if (!response.ok) throw new Error('Failed to fetch patients');
            return await response.json();
        } catch (error) {
            console.error('Error fetching patients:', error);
            throw error;
        }
    }

    // Get patient by ID
    static async getPatientById(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`);
            if (!response.ok) throw new Error('Patient not found');
            return await response.json();
        } catch (error) {
            console.error('Error fetching patient:', error);
            throw error;
        }
    }

    // Add new patient
    static async addPatient(patientData) {
        try {
            const response = await fetch(`${API_BASE_URL}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(patientData)
            });
            if (!response.ok) throw new Error('Failed to add patient');
            return await response.json();
        } catch (error) {
            console.error('Error adding patient:', error);
            throw error;
        }
    }

    // Update patient
    static async updatePatient(id, patientData) {
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(patientData)
            });
            if (!response.ok) throw new Error('Failed to update patient');
            return await response.json();
        } catch (error) {
            console.error('Error updating patient:', error);
            throw error;
        }
    }

    // Delete patient
    static async deletePatient(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete patient');
            return true;
        } catch (error) {
            console.error('Error deleting patient:', error);
            throw error;
        }
    }

    // Search by first name
    static async searchByFirstName(firstName) {
        try {
            const response = await fetch(`${API_BASE_URL}/search/firstname?firstName=${encodeURIComponent(firstName)}`);
            if (!response.ok) throw new Error('Search failed');
            return await response.json();
        } catch (error) {
            console.error('Error searching by first name:', error);
            throw error;
        }
    }

    // Search by last name
    static async searchByLastName(lastName) {
        try {
            const response = await fetch(`${API_BASE_URL}/search/lastname?lastName=${encodeURIComponent(lastName)}`);
            if (!response.ok) throw new Error('Search failed');
            return await response.json();
        } catch (error) {
            console.error('Error searching by last name:', error);
            throw error;
        }
    }

    // Search by email
    static async searchByEmail(email) {
        try {
            const response = await fetch(`${API_BASE_URL}/search/email?email=${encodeURIComponent(email)}`);
            if (!response.ok) throw new Error('Search failed');
            return await response.json();
        } catch (error) {
            console.error('Error searching by email:', error);
            throw error;
        }
    }

    // Get patients by status
    static async getPatientsByStatus(status) {
        try {
            const response = await fetch(`${API_BASE_URL}/status/${encodeURIComponent(status)}`);
            if (!response.ok) throw new Error('Failed to fetch patients by status');
            return await response.json();
        } catch (error) {
            console.error('Error fetching patients by status:', error);
            throw error;
        }
    }
}

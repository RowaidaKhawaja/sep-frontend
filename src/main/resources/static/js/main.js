// Visa Management System - Minimal JavaScript for API Integration

const API_BASE = 'http://localhost:8080';

// Show message
function showMessage(elementId, message, isSuccess = true) {
    const msgEl = document.getElementById(elementId);
    msgEl.textContent = message;
    msgEl.className = `alert ${isSuccess ? 'success' : 'error'}`;
    msgEl.classList.remove('hidden');
    setTimeout(() => msgEl.classList.add('hidden'), 5000);
}

// Handle form submission
function handleForm(formId, endpoint, method = 'POST') {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Remove empty fields
        Object.keys(data).forEach(key => {
            if (!data[key]) delete data[key];
        });

        try {
            const response = await fetch(`${API_BASE}${endpoint}`, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                showMessage('message', 'Operation successful!', true);
                form.reset();
            } else {
                showMessage('message', `Error: ${result.message || 'Operation failed'}`, false);
            }
        } catch (error) {
            showMessage('message', `Network error: ${error.message}`, false);
        }
    });
}

// Dynamic decision form fields
function setupDecisionForm() {
    const decisionType = document.getElementById('decisionType');
    const visaNumberGroup = document.getElementById('visaNumberGroup');
    const refusalReasonGroup = document.getElementById('refusalReasonGroup');
    const visaNumber = document.getElementById('visaNumber');
    const refusalReason = document.getElementById('refusalReason');

    if (!decisionType) return;

    decisionType.addEventListener('change', (e) => {
        if (e.target.value === 'ISSUED') {
            visaNumberGroup.style.display = 'block';
            refusalReasonGroup.style.display = 'none';
            visaNumber.required = true;
            refusalReason.required = false;
        } else if (e.target.value === 'REFUSED') {
            visaNumberGroup.style.display = 'none';
            refusalReasonGroup.style.display = 'block';
            visaNumber.required = false;
            refusalReason.required = true;
        } else {
            visaNumberGroup.style.display = 'none';
            refusalReasonGroup.style.display = 'none';
        }
    });
}

// Initialize forms when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Form handlers
    handleForm('applicantForm', '/applicants');
    handleForm('applicationForm', '/applications');
    handleForm('documentForm', '/applications/${document.getElementById("applicationId").value}/documents');
    handleForm('paymentForm', '/applications/${document.getElementById("applicationId").value}/payments');
    handleForm('appointmentForm', '/applications/${document.getElementById("applicationId").value}/appointments');
    handleForm('decisionForm', '/applications/${document.getElementById("applicationId").value}/decision');
    
    setupDecisionForm();
});
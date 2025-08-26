// API base URL - update this to match your backend URL
const API_BASE_URL = 'http://localhost:4000';

// Enable CORS for development
const corsProxy = 'https://cors-anywhere.herokuapp.com/';
const USE_CORS_PROXY = false; // Set to true if you get CORS errors

document.addEventListener('DOMContentLoaded', () => {
    const emailForm = document.getElementById('emailForm');
    const refreshLogsBtn = document.getElementById('refreshLogs');
    const statusDiv = document.getElementById('status');
    const logsTableBody = document.getElementById('logsTableBody');

    // Load logs when page loads
    loadLogs();
    
    // Test backend connection on page load
    testBackendConnection();

    // Handle form submission
    emailForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const subject = document.getElementById('subject').value;
        const recipients = document.getElementById('recipients').value
            .split(',')
            .map(email => email.trim())
            .filter(email => email);
        const body = document.getElementById('body').value;
        const attachments = document.getElementById('attachments').files;
        
        // Basic validation
        if (!subject || recipients.length === 0 || !body) {
            showStatus('Please fill in all required fields', 'danger');
            return;
        }
        
        try {
            showStatus('Sending emails...', 'info');
            
            // Create FormData for file uploads
            const formData = new FormData();
            formData.append('subject', subject);
            formData.append('body', body);
            
            // Add recipients as JSON array
            formData.append('recipients', JSON.stringify(recipients));
            
            // Add attachments if any
            if (attachments.length > 0) {
                for (let i = 0; i < attachments.length; i++) {
                    formData.append('attachments', attachments[i]);
                }
            }
            
            const url = USE_CORS_PROXY 
                ? `${corsProxy}${API_BASE_URL}/api/email/send`
                : `${API_BASE_URL}/api/email/send`;
                
            console.log('Sending request to:', url);
            const response = await fetch(url, {
                method: 'POST',
                body: formData,
                // Don't set Content-Type header when using FormData
                // The browser will set it with the correct boundary
            });
            
            const result = await response.json();
            
            if (response.ok) {
                showStatus('Emails sent successfully!', 'success');
                // Clear form
                emailForm.reset();
                // Refresh logs
                loadLogs();
            } else {
                showStatus(`Error: ${result.message || 'Failed to send emails'}`, 'danger');
            }
        } catch (error) {
            console.error('Error sending emails:', error);
            showStatus('An error occurred while sending emails', 'danger');
        }
    });
    
    // Handle refresh logs button
    refreshLogsBtn.addEventListener('click', loadLogs);
    
        // Test backend connection
    async function testBackendConnection() {
        try {
            const response = await fetch(`${API_BASE_URL}/health`);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            console.log('Backend connection successful:', data);
            showStatus('Connected to backend server', 'success');
            return true;
        } catch (error) {
            console.error('Backend connection failed:', error);
            showStatus(`Cannot connect to backend: ${error.message}`, 'danger');
            return false;
        }
    }
    
    // Function to load email logs
    async function loadLogs() {
        try {
            logsTableBody.innerHTML = '<tr><td colspan="5" class="text-center">Loading logs...</td></tr>';
            
            const url = USE_CORS_PROXY 
                ? `${corsProxy}${API_BASE_URL}/api/logs`
                : `${API_BASE_URL}/api/logs`;
                
            console.log('Fetching logs from:', url);
            const response = await fetch(url, {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const logs = await response.json();
            console.log('Received logs:', logs);
            
            if (logs.length === 0) {
                logsTableBody.innerHTML = '<tr><td colspan="5" class="text-center">No logs found</td></tr>';
                return;
            }
            
            logsTableBody.innerHTML = logs.map(log => `
                <tr>
                    <td>${log.id}</td>
                    <td>${log.recipientEmail}</td>
                    <td>${log.subject}</td>
                    <td>
                        <span class="badge ${log.status === 'SENT' ? 'bg-success' : 'bg-danger'}">
                            ${log.status}
                        </span>
                    </td>
                    <td>${new Date(log.createdAt).toLocaleString()}</td>
                </tr>
            `).join('');
            
        } catch (error) {
            console.error('Error loading logs:', error);
            logsTableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-danger">
                        Error loading logs. Please try again.
                    </td>
                </tr>`;
        }
    }
    
    // Helper function to show status messages
    function showStatus(message, type = 'info') {
        statusDiv.textContent = message;
        statusDiv.className = `alert alert-${type}`;
        statusDiv.style.display = 'block';
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                statusDiv.style.display = 'none';
            }, 5000);
        }
    }
});

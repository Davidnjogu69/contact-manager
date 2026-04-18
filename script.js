let contacts = [];

// Function to add a new contact
function addContact() {
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    // 1. Validation: Check for empty fields
    if (name === '' || email === '') {
        alert('Please fill in both name and email fields!');
        return;
    }
    
    // 2. Validation: Simple email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address (e.g., name@example.com)');
        return;
    }
    
    // Create contact object
    const contact = {
        id: Date.now(), // Unique ID based on timestamp
        name: name,
        email: email
    };
    
    // Add to array
    contacts.push(contact);
    
    // Save updated array to localStorage
    saveToLocalStorage();
    
    // Clear inputs and refresh the UI
    nameInput.value = '';
    emailInput.value = '';
    displayContacts();
}

// Function to delete a contact
function deleteContact(id) {
    // Filter out the contact with the matching ID
    contacts = contacts.filter(contact => contact.id !== id);
    
    saveToLocalStorage();
    displayContacts();
}

// Helper function to save current state
function saveToLocalStorage() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Function to update the DOM
function displayContacts() {
    const contactsList = document.getElementById('contactsList');
    const stats = document.getElementById('stats');
    
    // Handle empty state
    if (contacts.length === 0) {
        contactsList.innerHTML = '<p class="empty-message">No contacts yet. Add one above!</p>';
        stats.textContent = 'Total Contacts: 0';
        return;
    }
    
    // Build list HTML
    let html = '';
    contacts.forEach(contact => {
        html += `
            <div class="contact-item">
                <div class="contact-info">
                    <h3>${contact.name}</h3>
                    <p>${contact.email}</p>
                </div>
                <button class="delete-btn" onclick="deleteContact(${contact.id})">Delete</button>
            </div>
        `;
    });
    
    contactsList.innerHTML = html;
    stats.textContent = `Total Contacts: ${contacts.length}`;
}

// Initial load: Get data from localStorage when the page opens
window.addEventListener('load', () => {
    const savedData = localStorage.getItem('contacts');
    
    if (savedData) {
        try {
            contacts = JSON.parse(savedData);
            displayContacts();
        } catch (e) {
            console.error("Error parsing localStorage data", e);
            contacts = [];
        }
    } else {
        displayContacts(); // Show the empty message
    }
});
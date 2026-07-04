let currentUser = null;
let emails = [
    { id: 1, from: "Amazon", subject: "Your order has shipped!", body: "Your package is on the way.", folder: "inbox" },
    { id: 2, from: "LinkedIn", subject: "New connection request", body: "Sarah sent you a request.", folder: "inbox" }
];
let currentFolder = 'inbox';

function showFolder(folder) {
    currentFolder = folder;
    renderEmailList();
}

function renderEmailList() {
    const container = document.getElementById('email-list');
    const filtered = emails.filter(e => e.folder === currentFolder);
    container.innerHTML = filtered.map(email => `
        <div onclick="viewEmail(${email.id})" class="flex items-center gap-6 p-5 border-b hover:bg-gray-50 cursor-pointer">
            <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">${email.from[0]}</div>
            <div class="flex-1">
                <p class="font-medium">${email.from}</p>
                <p class="text-sm">${email.subject}</p>
            </div>
        </div>
    `).join('');
}

function viewEmail(id) {
    const email = emails.find(e => e.id === id);
    if (!email) return;
    
    document.getElementById('view-subject').textContent = email.subject;
    document.getElementById('view-from').textContent = `From: ${email.from}`;
    document.getElementById('view-body').textContent = email.body;
    
    document.getElementById('email-list').classList.add('hidden');
    document.getElementById('email-view').classList.remove('hidden');
}

function backToInbox() {
    document.getElementById('email-list').classList.remove('hidden');
    document.getElementById('email-view').classList.add('hidden');
}

function showComposeModal() {
    if (!currentUser) {
        alert("Please sign in first");
        showLoginModal();
        return;
    }
    document.getElementById('compose-modal').classList.remove('hidden');
    document.getElementById('compose-modal').classList.add('flex');
}

function closeComposeModal() {
    const modal = document.getElementById('compose-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function sendEmail() {
    alert("✅ Email sent! (Demo)");
    closeComposeModal();
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "user@gmail.com";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function searchEmails() {
    alert("🔍 Search results would appear here (Demo)");
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderEmailList();
});
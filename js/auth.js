function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function getCurrentUser() {
  const raw = localStorage.getItem('currentUser');
  return raw && raw !== 'null' ? JSON.parse(raw) : null;
}
function setCurrentUser(userObj) {
  localStorage.setItem('currentUser', JSON.stringify(userObj));
}
function clearCurrentUser() {
  localStorage.setItem('currentUser', 'null');
}

// registerUser({name, username, password}) -> returns user or throws Error
function registerUser({name, username, password}) {
  if (!username || !password) throw new Error('Username & password wajib diisi');
  const users = getUsers();
  if (users.some(u => u.username === username)) throw new Error('Username sudah digunakan');
  const newUser = { id: Date.now(), name: name || username, username, password, role: 'user' };
  users.push(newUser);
  saveUsers(users);
  return newUser;
}

// loginUser({username,password}) -> returns user or throws Error
function loginUser({username, password}) {
  const users = getUsers();
  const found = users.find(u => u.username === username && u.password === password);
  if (!found) throw new Error('Username atau password salah');
  setCurrentUser({ id: found.id, username: found.username, name: found.name, role: found.role });
  return found;
}

function logoutUser() {
  clearCurrentUser();
  window.location.href = 'index.html';
}

// showNavUser: set Login/Logout text in navbar (element id="authLink")
function showNavUser() {
  const authLink = document.getElementById('authLink');
  if (!authLink) return;
  const user = getCurrentUser();
  if (user) {
    authLink.textContent = 'Logout';
    authLink.href = '#';
    authLink.onclick = function(e) { e.preventDefault(); logoutUser(); };
  } else {
    authLink.textContent = 'Login';
    authLink.href = 'login.html';
    authLink.onclick = null;
  }
}

document.addEventListener('DOMContentLoaded', showNavUser);

// expose functions for pages
window.registerUser = registerUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
window.getCurrentUser = getCurrentUser;
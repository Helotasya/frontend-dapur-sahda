// seed initial data (users & products)
document.addEventListener('DOMContentLoaded', () => {
  // users seed: admin + sample user
  if (!localStorage.getItem('users')) {
    const users = [
      { id: 1, name: 'Admin Dapur', username: 'admin', password: 'admin123', role: 'admin' },
      { id: 2, name: 'Pembeli', username: 'user1', password: 'user123', role: 'user' }
    ];
    localStorage.setItem('users', JSON.stringify(users));
  }

  // products seed
  if (!localStorage.getItem('products')) {
    const products = [
      { id: 1, name: 'Nastar', category: 'kue-kering', stock: 40 },
      { id: 2, name: 'Kastengel', category: 'kue-kering', stock: 35 },
      { id: 3, name: 'Putri Salju', category: 'kue-kering', stock: 50 },
      { id: 4, name: 'Peyek Kacang', category: 'keripik', stock: 30 }
    ];
    localStorage.setItem('products', JSON.stringify(products));
  }

  // ensure currentUser key exists
  if (!localStorage.getItem('currentUser')) {
    localStorage.setItem('currentUser', 'null');
  }
});
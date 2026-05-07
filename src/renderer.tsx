import { User } from './user.js';

let allUsers: User[] = [];
let filteredUsers: User[] = [];

async function fetchUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  const users = await response.json() as User[];
  return users;
}

function showLoading(show: boolean) {
  const loading = document.getElementById('loading')!;
  loading.style.display = show ? 'block' : 'none';
}

function showSummary() {
  const summary = document.getElementById('summary')!;
  summary.style.display = 'block';
  summary.innerHTML = `
    <h3>Total Users: ${allUsers.length}</h3>
    <p>Displaying ${filteredUsers.length} user${filteredUsers.length !== 1 ? 's' : ''}</p>
  `;
}

function displayUsers(users: User[]) {
  const usersDiv = document.getElementById('users')!;
  usersDiv.innerHTML = '';

  if (users.length === 0) {
    usersDiv.innerHTML = '<p style="text-align: center; padding: 40px; color: #666;">No users found matching your search.</p>';
    return;
  }

  users.forEach(user => {
    const userDiv = document.createElement('div');
    userDiv.className = 'user';
    userDiv.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Email:</strong> <a href="mailto:${user.email}">${user.email}</a></p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
      <div class="address">
        <p><strong>Address:</strong></p>
        <p>${user.address.street}, ${user.address.suite}</p>
        <p>${user.address.city}, ${user.address.zipcode}</p>
        <p><em>Coordinates: ${user.address.geo.lat}, ${user.address.geo.lng}</em></p>
      </div>
      <div class="company">
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><em>"${user.company.catchPhrase}"</em></p>
        <p><small>${user.company.bs}</small></p>
      </div>
    `;
    usersDiv.appendChild(userDiv);
  });
}

function filterUsers(searchTerm: string) {
  if (!searchTerm.trim()) {
    filteredUsers = [...allUsers];
  } else {
    filteredUsers = allUsers.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  displayUsers(filteredUsers);
  showSummary();
}

document.getElementById('fetchBtn')!.addEventListener('click', async () => {
  console.log('Fetch button clicked');
  showLoading(true);
  try {
    console.log('Fetching users...');
    allUsers = await fetchUsers();
    console.log('Fetched users:', allUsers.length);
    const searchTerm = (document.getElementById('searchInput') as HTMLInputElement).value;
    filterUsers(searchTerm);
  } catch (error) {
    console.error('Error fetching users:', error);
    const usersDiv = document.getElementById('users')!;
    usersDiv.innerHTML = '<div class="error">Failed to fetch users. Please check your internet connection and try again.</div>';
  } finally {
    showLoading(false);
  }
});

document.getElementById('searchInput')!.addEventListener('input', (e) => {
  const searchTerm = (e.target as HTMLInputElement).value;
  filterUsers(searchTerm);
});

document.getElementById('searchInput')!.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const searchTerm = (e.target as HTMLInputElement).value;
    filterUsers(searchTerm);
  }
});

document.getElementById('searchBtn')!.addEventListener('click', () => {
  const searchTerm = (document.getElementById('searchInput') as HTMLInputElement).value;
  filterUsers(searchTerm);
});
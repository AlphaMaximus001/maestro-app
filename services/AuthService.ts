// Define what a User looks like
export interface User {
  token: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  email: string;
}

// MOCK DATA (The "Database")
const MOCK_DB = [
  { email: 'student@test.com', password: '123', role: 'student', name: 'Pravek' },
  { email: 'teacher@test.com', password: '123', role: 'teacher', name: 'Prof. Rahul' },
];

// The Service
export const AuthService = {
  
  // Simulation of: POST /api/login
  login: async (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      
      // Simulate Network Delay (0.5s)
      setTimeout(() => {
        const user = MOCK_DB.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        
        if (user) {
          resolve({
            token: 'fake-jwt-token-123',
            name: user.name,
            role: user.role as any,
            email: user.email
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500); 
    });
  },

  // Simulation of: POST /api/logout
  logout: async (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 200);
    });
  }
};
import { Worker, User, Contractor } from '../types';
import { MOCK_WORKERS, MOCK_CONTRACTORS } from '../constants';

const WORKERS_KEY = 'buildflow_workers_v1';
const USERS_KEY = 'buildflow_users_v1';
const CONTRACTORS_KEY = 'buildflow_contractors_v1';

export const storage = {
  getWorkers: (): Worker[] => {
    const saved = localStorage.getItem(WORKERS_KEY);
    if (!saved) {
      localStorage.setItem(WORKERS_KEY, JSON.stringify(MOCK_WORKERS));
      return MOCK_WORKERS;
    }
    return JSON.parse(saved);
  },

  addWorker: (worker: Omit<Worker, 'id' | 'rating' | 'availability'>) => {
    const workers = storage.getWorkers();
    const newWorker: Worker = {
      ...worker,
      id: `w-${Math.random().toString(36).substr(2, 9)}`,
      rating: 5.0,
      availability: true,
      phone: worker.phone
    };
    const updated = [...workers, newWorker];
    localStorage.setItem(WORKERS_KEY, JSON.stringify(updated));
    return newWorker;
  },

  deleteWorker: (id: string) => {
    const workers = storage.getWorkers();
    const updated = workers.filter(w => w.id !== id);
    localStorage.setItem(WORKERS_KEY, JSON.stringify(updated));
  },

  updateWorker: (id: string, updates: Partial<Worker>) => {
    const workers = storage.getWorkers();
    const index = workers.findIndex(w => w.id === id);
    if (index >= 0) {
      workers[index] = { ...workers[index], ...updates };
      localStorage.setItem(WORKERS_KEY, JSON.stringify(workers));
      return workers[index];
    }
    return null;
  },

  getWorkerByEmail: (email: string): Worker | null => {
    const workers = storage.getWorkers();
    // We'll use name as a proxy for email in this simple mock storage if email isn't in the worker type
    // Or better, let's assume we can find them. For now, let's just use ID or Name.
    return workers.find(w => w.name.toLowerCase() === email.toLowerCase()) || null;
  },

  getContractors: (): Contractor[] => {
    const saved = localStorage.getItem(CONTRACTORS_KEY);
    if (!saved) {
      localStorage.setItem(CONTRACTORS_KEY, JSON.stringify(MOCK_CONTRACTORS));
      return MOCK_CONTRACTORS;
    }
    return JSON.parse(saved);
  },

  deleteContractor: (id: string) => {
    const contractors = storage.getContractors();
    const updated = contractors.filter(c => c.id !== id);
    localStorage.setItem(CONTRACTORS_KEY, JSON.stringify(updated));
  },

  addContractor: (contractor: Omit<Contractor, 'id' | 'rating' | 'availability' | 'projectsCompleted'>) => {
    const contractors = storage.getContractors();
    const newContractor: Contractor = {
      ...contractor,
      id: `c-${Math.random().toString(36).substr(2, 9)}`,
      rating: 5.0,
      availability: true,
      projectsCompleted: 0
    };
    const updated = [...contractors, newContractor];
    localStorage.setItem(CONTRACTORS_KEY, JSON.stringify(updated));
    return newContractor;
  },

  updateContractor: (id: string, updates: Partial<Contractor>) => {
    const contractors = storage.getContractors();
    const index = contractors.findIndex(c => c.id === id);
    if (index >= 0) {
      contractors[index] = { ...contractors[index], ...updates };
      localStorage.setItem(CONTRACTORS_KEY, JSON.stringify(contractors));
      return contractors[index];
    }
    return null;
  },

  // Simple user storage for demo purposes
  getUsers: (): User[] => {
    const saved = localStorage.getItem(USERS_KEY);
    return saved ? JSON.parse(saved) : [];
  },

  getUserByEmail: (email: string): User | null => {
    const users = storage.getUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  saveUser: (user: User) => {
    const users = storage.getUsers();
    const existingIndex = users.findIndex(u => u.email === user.email);
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

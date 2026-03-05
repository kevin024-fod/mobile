import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://10.212.10.165 /api'; // Remplacez par votre IP locale

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Intercepteur pour ajouter le token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  getUser: () => api.get('/user')
};

export const chaussures = {
  getAll: () => api.get('/chaussures'),
  getOne: (id) => api.get(`/chaussures/${id}`)
};

export const panier = {
  get: () => api.get('/panier'),
  ajouter: (id, quantite) => api.post(`/panier/ajouter/${id}`, { quantite }),
  mettreAJour: (id, quantite) => api.put(`/panier/${id}`, { quantite }),
  supprimer: (id) => api.delete(`/panier/${id}`)
};

export const commandes = {
  getMine: () => api.get('/mes-commandes'),
  passer: () => api.post('/commandes'),
  getAll: () => api.get('/commandes'),
  updateStatut: (id, statut) => api.put(`/commandes/${id}`, { statut })
};

export default api;
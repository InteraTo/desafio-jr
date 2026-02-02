export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Pet {
  id: string;
  name: string;
  age: number;
  type: 'gato' | 'cachorro';
  breed: string;
  ownerName: string;
  ownerContact: string;
  userId: string;
  user?: User;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiError {
  error: string;
  details?: Record<string, string[]>;
}

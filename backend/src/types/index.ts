import { Request } from 'express';

export interface AuthRequest extends Request {
  userId?: string;
}

export interface UserPayload {
  userId: string;
  email: string;
}

export interface CreateUserDTO {
  email: string;
  password: string;
  name: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface CreatePetDTO {
  name: string;
  age: number;
  type: string;
  breed: string;
  ownerName: string;
  ownerContact: string;
}

export interface UpdatePetDTO {
  name?: string;
  age?: number;
  type?: string;
  breed?: string;
  ownerName?: string;
  ownerContact?: string;
}

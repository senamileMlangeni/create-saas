import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

interface User {
  id: number;
  email: string;
  password: string;
  role: string;
}

@Injectable()
export class AuthService {
  private users: User[] = [];

  // Signup - default role = "user"
  async signup(email: string, password: string) {
    // Check if email exists
    const exists = this.users.find(u => u.email === email);
    if (exists) return { error: 'Email already registered' };

    const hashed = await bcrypt.hash(password, 10);

    const user: User = {
      id: this.users.length + 1,
      email,
      password: hashed,
      role: 'user', // always default
    };

    this.users.push(user);

    return {
      message: 'User registered successfully',
      user: { id: user.id, email: user.email, role: user.role },
    };
  }

  // Login
  async login(email: string, password: string) {
    const user = this.users.find(u => u.email === email);
    if (!user) return { error: 'User not found' };

    const match = await bcrypt.compare(password, user.password);
    if (!match) return { error: 'Wrong password' };

    return {
      message: 'Login successful',
      user: { id: user.id, email: user.email, role: user.role },
    };
  }
}

import { BaseService } from './base.service';
import { User, UserWithoutPassword } from '@/types/models/User';
import { dummyUsers } from '@/data/users.data';

class AuthService extends BaseService {
  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<UserWithoutPassword> {
    try {
      this.log('Attempting login', { email });
      await this.delay(800); // Slightly longer delay to simulate auth check

      const user = dummyUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Remove password from response (never send passwords to client)
      const { password: _, ...userWithoutPassword } = user;

      this.log('Login successful', { userId: user.id, role: user.role });
      return userWithoutPassword;
    } catch (error) {
      return this.handleError(error, 'AuthService.login');
    }
  }

  /**
   * Logout (just a placeholder for future backend integration)
   */
  async logout(): Promise<void> {
    try {
      this.log('Logging out');
      await this.delay(300);
      // In a real app, this would invalidate tokens, clear sessions, etc.
    } catch (error) {
      return this.handleError(error, 'AuthService.logout');
    }
  }

  /**
   * Validate if user is authenticated (check token, etc.)
   * For now, just returns true if user object exists
   */
  async validateAuth(user: UserWithoutPassword | null): Promise<boolean> {
    try {
      await this.delay(200);
      return user !== null;
    } catch (error) {
      return this.handleError(error, 'AuthService.validateAuth');
    }
  }
}

export const authService = new AuthService();

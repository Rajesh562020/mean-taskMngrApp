import { Injectable, signal } from '@angular/core';
import { User , LoggedInUser} from '../models/user-auth.model';

@Injectable({
  providedIn: 'root'
})
export class Auth {
// Key for storing the list of all registered users
  private readonly ALL_USERS_KEY = 'registeredUsers';
  // Key for storing the currently logged-in user's identifier
  private readonly CURRENT_USER_KEY = 'currentUser';

  // Signals to manage authentication state and current user
  private _isAuthenticated = signal<boolean>(this.checkAuthStatus());
  isAuthenticated = this._isAuthenticated.asReadonly(); // Expose as readonly signal

  private _currentUser = signal<LoggedInUser | null>(this.getStoredCurrentUser());
  currentUser = this._currentUser.asReadonly(); // Expose as readonly signal

  // constructor(private router: Router) { }

  // Initializes the authentication status based on localStorage
  private checkAuthStatus(): boolean {
    return !!localStorage.getItem(this.CURRENT_USER_KEY);
  }

  // Retrieves the currently logged-in user from localStorage
  private getStoredCurrentUser(): LoggedInUser | null {
    const userJson = localStorage.getItem(this.CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }

  // --- Signup Logic ---
  signup(username: string, password: string, email?: string): boolean {
    console.log("Signup called for:", username);

    // Get existing users or initialize an empty array
    let users: User[] = JSON.parse(localStorage.getItem(this.ALL_USERS_KEY) || '[]');

    // Check if user already exists (by username or email)
    const userExists = users.some(u => u.username === username || (email && u.email === email));

    if (userExists) {
      console.warn('Signup failed: User with this username or email already exists.');
      return false;
    }

    // Create a new user object
    const newUser: User = { username, password, email }; // WARNING: Storing plain password!
    users.push(newUser);

    // Store the updated list of users
    localStorage.setItem(this.ALL_USERS_KEY, JSON.stringify(users));

    console.log('User registered successfully:', username);
    // Optionally, log in the user immediately after signup
    this.login(username, password);
    return true;
  }

  // --- Login Logic ---
  login(username: string, password: string): boolean {
    console.log("Login called for:", username);

    let users: User[] = JSON.parse(localStorage.getItem(this.ALL_USERS_KEY) || '[]');
    const foundUser = users.find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      // For a real app, this would be a token from a backend.
      // Here, we store a simplified user object to indicate login.
      const userToStore: LoggedInUser = { username: foundUser.username, email: foundUser.email }; // Exclude password
      localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(userToStore));
      this._isAuthenticated.set(true);
      this._currentUser.set(userToStore); // Set the current user signal
      // this.router.navigate(['/home']); // Navigate to your protected home page
      console.log('Logged in successfully!');
      return true;
    } else {
      console.warn('Login failed: Invalid username or password.');
      return false;
    }
    
  }
    // --- Logout Logic ---
    logout(): void {
      localStorage.removeItem(this.CURRENT_USER_KEY);
      this._isAuthenticated.set(false);
      this._currentUser.set(null); // Clear the current user signal
      // this.router.navigate(['/login']); // Navigate to login page
      console.log('Logged out successfully!');
    }
}

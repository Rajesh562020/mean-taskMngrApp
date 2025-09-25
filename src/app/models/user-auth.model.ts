export interface User {
  username: string;
  email?: string; // Adding email, but making it optional if you only need username for now
  password: string; // WARNING: Insecure for local storage in production!
}

// export interface AuthData {
//   username: string;
//   password: string;
// }

export interface LoggedInUser {
  username: string;
  email?: string;
}
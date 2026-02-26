export type User = {
  username: string;
  password: string;
};

export type UserProfile = {
  id?: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
};
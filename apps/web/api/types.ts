export type User = {
  id: string;
  email: string;
  createdAt: string;
};

export type Project = {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
};

export type Environment = {
  id: string;
  projectId: string;
  name: string;
  createdAt: string;
};

export type Secret = {
  id: string;
  environmentId: string;
  key: string;
  createdAt: string;
};

export type Machine = {
  id: string;
  projectId: string;
  environmentId: string;
  name: string;
  clientId: string;
  createdAt: string;
};

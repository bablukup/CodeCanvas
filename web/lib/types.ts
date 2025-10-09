// User type from Appwrite Account
export interface User {
  $id: string;
  email: string;
  name: string;
}

// Code snippet document structure
export interface Snippet {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  code: string;
  theme: string;
  aiExplanation: string;
  imageFileId: string;
  $owner: string; // User ID who created the snippet
  liveViews: number;
}

// Comment document structure
export interface Comment {
  $id: string;
  $createdAt: string;
  snippetId: string;
  text: string;
  userName: string;
  $owner: string; // User ID who created the comment
}

// Input type for AI processor function
export interface AIProcessorInput {
  code: string;
}

// Output type from AI processor function
export interface AIProcessorOutput {
  explanation: string;
  imageFileId: string;
}

// Theme options for code editor
export type CodeTheme =
  | "dracula"
  | "monokai"
  | "github-dark"
  | "nord"
  | "one-dark-pro"
  | "synthwave-84";

// Form data for creating a new snippet
export interface CreateSnippetData {
  code: string;
  theme: CodeTheme;
}

// Auth form types
export type AuthMode = "login" | "signup";

export interface AuthFormData {
  email: string;
  password: string;
  name?: string; // Only for signup
}

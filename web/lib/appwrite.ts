import { Client, Account, Databases, Storage, Functions } from "appwrite";

// Appwrite client configuration
const client = new Client();

client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!) // Your Appwrite Endpoint
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!); // Your Project ID

// Initialize Appwrite services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const functions = new Functions(client);

// Database and Collection IDs (from your schema)
export const DATABASE_ID = "65f3a0c0e0000";
export const SNIPPETS_COLLECTION_ID = "65f3a0c0e1234";
export const COMMENTS_COLLECTION_ID = "65f3a0c0e5678";

// Storage bucket ID (for code snippet images)
export const STORAGE_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID!;

// Function ID for AI processor
export const AI_PROCESSOR_FUNCTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_FUNCTION_ID!;

// Export client for realtime subscriptions
export { client };

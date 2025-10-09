import { functions, AI_PROCESSOR_FUNCTION_ID } from "./appwrite";
import { AIProcessorInput, AIProcessorOutput } from "./types";

/**
 * Calls the AI processor Appwrite Function
 * This function takes code as input and returns:
 * - AI-generated explanation
 * - Generated PNG image file ID
 */
export async function callAIProcessor(
  code: string
): Promise<AIProcessorOutput> {
  try {
    const payload: AIProcessorInput = { code };

    // Execute Appwrite Function
    const execution = await functions.createExecution(
      AI_PROCESSOR_FUNCTION_ID,
      JSON.stringify(payload),
      false // async = false (wait for response)
    );

    // Check if execution was successful
    if (execution.status !== "completed") {
      throw new Error("AI processing failed");
    }

    // Parse the response
    const response: AIProcessorOutput = JSON.parse(execution.response);

    return response;
  } catch (error) {
    console.error("Error calling AI processor:", error);
    throw new Error("Failed to process code with AI");
  }
}

/**
 * Helper to check if AI processing is available
 */
export function isAIProcessingAvailable(): boolean {
  return !!AI_PROCESSOR_FUNCTION_ID;
}

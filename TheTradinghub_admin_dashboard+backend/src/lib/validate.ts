/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/validate.ts

import { ZodSchema } from "zod";

export function validateRequest(body: any, schema: ZodSchema) {
  try {
    const result = schema.safeParse(body);

    if (!result.success) {
      const errorMessage = result.error.errors
        .map((err) => `${err.path.join(".")}: ${err.message}`)
        .join(", ");
      return {
        success: false,
        error: "Validation failed",
        details: errorMessage
      };
    }

    // Return validated data
    return {
      success: true,
      data: result.data
    };
    
  } catch (e: any) {
    console.log(e.message);
    return {
      success: false,
      error: "Invalid body format"
    };
  }
}

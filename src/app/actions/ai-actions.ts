"use server";

import { getGeminiModel } from "@/lib/ai/gemini";
import { MealLogSchema } from "@/lib/shared/schemas";

export async function parseMealNutrition(description: string) {
  const model = getGeminiModel();
  
  const prompt = `
    Analyze the following meal description and provide estimated nutritional values (calories, protein, carbs, fats) in JSON format.
    Meal: "${description}"
    
    Response format:
    {
      "name": "Meal name",
      "calories": 0,
      "protein": 0,
      "carbs": 0,
      "fats": 0,
      "category": "lunch"
    }
    Only return the JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Clean JSON if it has markdown formatting
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Parse Error:", error);
    throw new Error("Failed to parse meal nutrition");
  }
}

export async function generateHealthySwap(mealName: string) {
  const model = getGeminiModel();
  
  const prompt = `
    Suggest a healthier alternative to "${mealName}". 
    Focus on "Intelligent Wellness": nutrient density, lower processed sugars, higher protein.
    
    Response format (JSON):
    {
      "originalMeal": "${mealName}",
      "alternativeMeal": "Suggested healthier alternative",
      "reason": "Why is this better?",
      "benefits": ["Benefit 1", "Benefit 2"],
      "nutritionalDifference": {
        "caloriesSaved": 150,
        "proteinGained": 10
      }
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Swap Error:", error);
    throw new Error("Failed to generate healthy swap");
  }
}

export async function generatePantryRecipe(ingredients: string[]) {
  const model = getGeminiModel();
  
  const prompt = `
    Generate a healthy recipe using some or all of these ingredients: ${ingredients.join(', ')}.
    Include nutritional estimates.
    
    Response format (JSON):
    {
      "title": "Recipe Name",
      "description": "Short description",
      "ingredients": [
        {"item": "Ingredient", "amount": "Amount"}
      ],
      "instructions": ["Step 1", "Step 2"],
      "nutrition": {
        "calories": 400,
        "protein": 25,
        "carbs": 40,
        "fats": 15
      },
      "prepTime": 20,
      "difficulty": "easy"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Recipe Error:", error);
    throw new Error("Failed to generate recipe");
  }
}

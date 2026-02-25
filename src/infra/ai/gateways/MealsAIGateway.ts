import { Meal } from "@application/entities/Meal";
import { MealsFileStorageGateway } from "@infra/gateways/MealsFileStorageGateway";
import { Injectable } from "@kernel/decorators/Injectable";
import { getImagePrompt } from "../prompts/getImagePrompt";
import { ContentListUnion, GoogleGenAI } from "@google/genai";
import * as z from "zod";
import { getTextPrompt } from "../prompts/getTextPrompt";
import { downloadFileFromURL } from "@shared/utils/downloadFileFromURL";

const mealSchema = z.object({
  name: z.string(),
  icon: z.string(),
  foods: z.array(
    z.object({
      name: z.string(),
      quantity: z.string(),
      calories: z.number(),
      carbohydrates: z.number(),
      fats: z.number(),
      proteins: z.number(),
    }),
  ),
});

@Injectable()
export class MealsAIGateway {
  constructor(
    private readonly mealsFileStorageGateway: MealsFileStorageGateway,
  ) {}

  private readonly client = new GoogleGenAI({});

  async processMeal(meal: Meal): Promise<MealsAIGateway.ProcessMealResult> {
    const mealFileURL = this.mealsFileStorageGateway.getFileURL(
      meal.inputFileKey,
    );

    if (meal.inputType === Meal.InputType.PICTURE) {
      const buffer = await downloadFileFromURL(mealFileURL);
      const base64ImageData = buffer.toString("base64");

      return this.callAI({
        mealId: meal.id,
        systemPrompt: getImagePrompt(),
        userMessageParts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64ImageData,
            },
          },
          { text: `Meal date: ${meal.createdAt}` },
        ],
      });
    }

    const buffer = await downloadFileFromURL(mealFileURL);

    const base64AudioFile = buffer.toString("base64");

    return this.callAI({
      mealId: meal.id,
      systemPrompt: getTextPrompt(),
      userMessageParts: [
        {
          inlineData: {
            mimeType: "audio/m4a",
            data: base64AudioFile,
          },
        },
        { text: `Meal date: ${meal.createdAt}` },
      ],
    });
  }

  private async callAI({
    mealId,
    systemPrompt,
    userMessageParts,
  }: MealsAIGateway.CallAIParams): Promise<MealsAIGateway.ProcessMealResult> {
    const response = await this.client.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: userMessageParts,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseJsonSchema: z.toJSONSchema(mealSchema),
      },
    });

    if (!response.text) {
      console.error("Gemini response: ", response);
      throw new Error(`Failed processing meal "${mealId}"`);
    }

    const { success, error, data } = mealSchema.safeParse(
      JSON.parse(response.text),
    );

    if (!success) {
      console.log("Zod error: ", JSON.stringify(error.issues));
      console.error("Gemini response: ", response);
      throw new Error(`Failed processing meal "${mealId}"`);
    }

    return data;
  }
}

export namespace MealsAIGateway {
  export type ProcessMealResult = {
    name: string;
    icon: string;
    foods: Meal.Food[];
  };

  export type CallAIParams = {
    mealId: string;
    systemPrompt: string;
    userMessageParts: ContentListUnion;
  };
}

import { command, form, getRequestEvent, query } from "$app/server";
import { error, invalid } from "@sveltejs/kit";
import { z } from "zod";
import type { StandardSchemaV1 } from "@standard-schema/spec";
const forms = new Map<string, z.infer<typeof builderSchema>>();
const schemas = new Map<string, z.ZodType>();
const results = new Map<string, any>();

const builderSchema = z.object({
  fields: z.array(
    z.object({
      type: z.union([z.literal("text"), z.literal("multiple-choice")]),
      id: z.string(),
      data: z.record(z.string(), z.any()),
    })
  ),
});

export const addForm = command(builderSchema, async (data) => {
  const id = crypto.randomUUID();
  forms.set(id, data);

  const shape = Object.fromEntries(
    data.fields.map((field) => {
      if (field.type === "text") {
        return [field.id, z.string().trim().min(1, "This field is required")];
      }

      if (field.type === "multiple-choice") {
        return [
          field.id,
          z
            .string("This Field is required")
            .trim()
            .min(1, "This field is required"),
        ];
      }

      throw new Error("Unknown field type: " + field.type);
    })
  );

  schemas.set(id, z.object(shape));

  console.dir(forms, { depth: null });
  console.dir(schemas, { depth: null });

  return { success: true };
});

export const getForm = query(z.string(), async (id) => {
  return forms.get(id)?.fields;
});

export const getAllForms = query(async () => {
  return Array.from(forms.entries()).map(([id, form]) => ({ id, form }));
});

async function safeParse<I, O>(schema: StandardSchemaV1<I, O>, input: I) {
  const result = await schema["~standard"].validate(input);
  if (result.issues) return { success: false, issues: result.issues } as const;
  else return { success: true, output: result.value } as const;
}

// note this is unchecked because we are unable to dynamically create a form schema and pass it to the form function
export const fillInForm = form(
  "unchecked",
  async (data: Record<string, FormDataEntryValue>) => {
    const { params } = getRequestEvent();

    if (!params.formId) {
      return error(400, "formId is required");
    }

    if (!schemas.has(params.formId) || !forms.has(params.formId)) {
      return error(404, "Form not found");
    }

    const schema = schemas.get(params.formId);
    const validated = await safeParse(schema!, data);

    results.set(params.formId, validated.output);
    console.log("Stored result for form", params.formId, validated.output);

    if (!validated.success) {
      throw invalid(...validated.issues);
    }

    return { success: true };
  }
);

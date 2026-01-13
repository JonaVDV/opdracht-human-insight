import { uuid } from "$lib/utils";
import { createContext } from "svelte";

export const mode = $state<{ current: "edit" | "preview" }>({
  current: "edit",
});

export class FormBuilder {
  fields: Array<{
    type: "text" | "multiple-choice";
    id: string;
    data: Record<string, any>;
  }> = $state([]);

  removeField() {}

  addField(type: "text" | "multiple-choice") {
    // string based uuid because it can not have numbers at the start
    this.fields.push({ type, id: uuid(8), data: {} });
  }

  updateField(id: string, data: Record<string, any>) {
    const field = this.fields.find((f) => f.id === id);
    if (field) {
      field.data = data;
    }
  }
}

const [getFormBuilder, setFormBuilder] = createContext<FormBuilder>();
export { getFormBuilder, setFormBuilder };

<script lang="ts">
  import type { PageProps } from "./$types";
  import { fillInForm, getForm } from "../../builder.remote";

  let { params }: PageProps = $props();
  const fields = $derived(await getForm(params.formId));
</script>

<svelte:boundary>
  <main class="container">
    <form {...fillInForm}>
      {#each fields as field}
        {@const issues = fillInForm.fields.allIssues()}
        {@const label = field.data.label}
        {@const idReplaced = field.id.replaceAll("-", "")}
        {#if field.type === "text"}
          <div>
            <label for={idReplaced}>{label}</label>
            <input type="text" id={field.id} name={idReplaced} />
            {#if issues && issues.length > 0}
              {#each issues.filter((issue) => issue.path[0] === idReplaced) as issue}
                <p class="error">{issue.message}</p>
              {/each}
            {/if}
          </div>
        {/if}

        {#if field.type === "multiple-choice"}
          <fieldset>
            <legend>{label}</legend>
            {#each field.data.options as option}
              <label for={option.replace(" ", "_")}>
                {option}
                <input
                  type="radio"
                  name={idReplaced}
                  value={option}
                  id={option.replace(" ", "_")}
                />
              </label>
            {/each}
            {#if issues && issues.length > 0}
              {#each issues.filter((issue) => issue.path[0] === idReplaced) as issue}
                <p class="error">{issue.message}</p>
              {/each}
            {/if}
          </fieldset>
        {/if}
      {/each}

      <button type="submit"> Submit </button>
    </form>
    {#if fillInForm && fillInForm.result?.success}
      <p>Form submitted successfully!</p>
    {/if}
  </main>
</svelte:boundary>

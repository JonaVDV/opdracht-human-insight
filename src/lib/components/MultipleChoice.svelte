<script lang="ts">
  import { getFormBuilder, mode } from "./appstate.svelte";

  let options = $state<string[]>([""]);
  let label = $state<string>("");

  interface Props {
    id: string;
  }

  const formBuilder = getFormBuilder();

  $effect(() => {
    if (formBuilder) {
      formBuilder.updateField(id, {
        options,
        label,
      });
    }
  });

  let { id }: Props = $props();
</script>

<div class="card" data-type="multiple-choice">
  {#if mode.current === "edit"}
    <div class="edit-mode">
      <label>
        label
        <input
          type="text"
          required
          name="input-label"
          id=""
          bind:value={label}
        />
      </label>
      <fieldset>
        <legend> options </legend>
        {#each options as option, index}
          <div class="flex-group">
            <input required type="text" bind:value={options[index]} />
            <button onclick={() => options.splice(index, 1)}>x</button>
          </div>
        {/each}
      </fieldset>
      <button onclick={() => options.push("")}> + </button>
    </div>
  {/if}

  {#if mode.current === "preview"}
    <fieldset class="preview-mode">
      <legend>
        {label}
      </legend>
      {#each options as option}
        <label>
          {option}
          <input
            type="radio"
            disabled={mode.current === "preview"}
            name={option}
            id={option}
          />
        </label>
      {/each}
    </fieldset>
  {/if}
</div>

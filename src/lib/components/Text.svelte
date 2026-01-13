<script lang="ts">
  import { getFormBuilder, mode } from "./appstate.svelte";

  let label = $state<string>("");

  interface Props {
    id: string;
  }

  let { id }: Props = $props();

  const formBuilder = getFormBuilder();

  $effect(() => {
    if (formBuilder) {
      formBuilder.updateField(id, {
        label,
      });
    }
  });
</script>

<div class="card" data-type="text">
  {#if mode.current === "edit"}
    <div class="edit-mode">
      <input
        type="text"
        name="input-label"
        required
        bind:value={label}
        placeholder="Text Input Label"
      />
    </div>
  {/if}
  {#if mode.current === "preview" || mode.current === "fill-in"}
    <div class="preview-mode">
      <label
        >{label}
        <textarea name="" id={id} disabled={mode.current !== "fill-in"}>
        </textarea>
      </label>
    </div>
  {/if}
</div>

<script lang="ts">
  import {
    FormBuilder,
    mode,
    setFormBuilder,
  } from "$lib/components/appstate.svelte";
  import MultipleChoice from "$lib/components/MultipleChoice.svelte";
  import Text from "$lib/components/Text.svelte";
  import Sortable from "sortablejs";
  import { addForm } from "./builder.remote";

  let formMain = $state<HTMLElement | null>(null);
  let list = $state<HTMLElement | null>(null);
  const formBuilder = setFormBuilder(new FormBuilder());

  $effect(() => {
    if (!formMain || !list) return;

    Sortable.create(formMain, {
      group: {
        name: "form-blocks",
        pull: false,
        put: true,
      },

      filter: ".filtered",
      onAdd: (evt) => {
        if (formBuilder) {
          formBuilder.addField(
            (evt.item.dataset.type as "text" | "multiple-choice") ?? "text"
          );
          evt.item.remove();
        }
      },
    });

    Sortable.create(list, {
      group: {
        name: "form-blocks",
        pull: "clone",
        put: false,
      },
    });
  });

  async function saveForm() {
    await addForm({ fields: $state.snapshot(formBuilder.fields) });
  }

  function setMode(newMode: "edit" | "preview") {
    mode.current = newMode;
  }
</script>

<main class="container">
  <div class="grid">
    <div class="form-block-list">
      <ul bind:this={list} role="list">
        <li data-type="multiple-choice">multiple choice</li>
        <li data-type="text">text input</li>
      </ul>
    </div>

    <div>
      <h3 class="filtered">Drop form blocks here</h3>
      <ul
        role="list"
        class="form-main overflow-auto | flow"
        bind:this={formMain}
      >
        {#each formBuilder.fields as field (field.id)}
          {#if field.type === "text"}
            <Text id={field.id}></Text>
          {/if}

          {#if field.type === "multiple-choice"}
            <MultipleChoice id={field.id}></MultipleChoice>
          {/if}
        {/each}
      </ul>
      <button class="ml-auto" onclick={async () => await saveForm()}>
        Save Form
      </button>
    </div>

    <div>
      <div class="mode-switch">
        <button onclick={() => setMode("edit")}>edit</button><button
          onclick={() => setMode("preview")}>preview</button
        >
      </div>
      <a href="/forms"> To forms list </a>
    </div>
  </div>
</main>

<style>
  main,
  :global(body, html, .grid) {
    height: 100%;
  }
  .form-main,
  .form-block-list {
    border: 1px solid #ccc;
    /* height: 100%; */
    padding: 2rem;
  }

  ul[role="list"] li {
    list-style: none;
    /* padding: 0;
    margin: 0; */
  }

  .ml-auto {
    margin-inline-start: auto;
  }
</style>

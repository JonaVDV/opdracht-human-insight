<script lang="ts">
  import { getAllForms } from "../builder.remote";
  import type { PageProps } from "./$types";
</script>

{#each await getAllForms() as { id }}
  <a href="/forms/{id}">
    Form {id}
  </a><br />
{/each}

<a href="/" class="button"> Back to builder </a>

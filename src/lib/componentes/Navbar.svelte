<script lang="ts">
  import supabase from "../supabase";
  import { goto } from "$app/navigation";

  const enlaces = [
    { nombre: "Inicio", ruta: "/home" },
    { nombre: "Productos", ruta: "/products" },
  ];

  let error = $state("");
  let loading = $state(false);

  async function cerrarSesion() {
    error = "";
    loading = true;
    try {
      const { error: err } = await supabase.auth.signOut();
      if (err) throw err;
      await goto("/");
    } catch (e: any) {
      error = "No se pudo cerrar sesión: " + e.message;
    } finally {
      loading = false;
    }
  }
</script>

<nav class="navbar navbar-expand bg-white border-bottom px-3 py-3">
  <div class="container flex-wrap gap-2">
    <a class="navbar-brand fw-bold brand" href="/home">Product Manager</a>
    <ul class="navbar-nav me-auto">
      {#each enlaces as enlace}
        <li class="nav-item">
          <a class="nav-link" href={enlace.ruta}>{enlace.nombre}</a>
        </li>
      {/each}
    </ul>
    <button class="btn btn-outline-primary btn-sm" onclick={cerrarSesion} disabled={loading}>
      Cerrar sesión
    </button>
  </div>
</nav>
{#if error}
  <div class="alert alert-danger m-3">{error}</div>
{/if}

<style>
  .brand { color: #8D4C28; }
</style>

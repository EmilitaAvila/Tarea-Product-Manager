<script lang="ts">
  import Navbar from "../../lib/componentes/Navbar.svelte";
  import supabase from "../../lib/supabase";
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";

  let email = $state("");
  let verificado = $state(false);

  onMount(async () => {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        await goto("/");
        return;
      }
      email = data.user.email ?? "";
      verificado = true;
    } catch {
      await goto("/");
    }
  });
</script>

<svelte:head>
  <title>Product Manager | Inicio</title>
</svelte:head>

{#if verificado}
  <Navbar />
  <div class="container py-5" style="max-width: 760px;">
    <div class="alert alert-info">Has iniciado sesión correctamente.</div>
    <section class="card border-0 shadow-sm rounded-4 p-4 p-md-5">
      <p class="text-primary fw-semibold mb-2">GESTIÓN DE PRODUCTOS</p>
      <h1 class="fw-bold mb-3">¡Bienvenida!</h1>
      <p class="text-muted mb-2">Sesión activa: {email}</p>
      <p>Registra tus productos con su nombre, descripción, precio, stock y categoría.</p>
      <div>
        <a class="btn btn-primary px-4" href="/products">Registrar producto</a>
      </div>
    </section>
  </div>
{:else}
  <p class="text-center mt-5">Verificando sesión...</p>
{/if}

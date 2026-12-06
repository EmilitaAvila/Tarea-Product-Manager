<script lang="ts">
  import supabase from "../../lib/supabase";
  import Navbar from "../../lib/componentes/Navbar.svelte";
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";

  const TABLA = "products";

  let nombre = $state("");
  let descripcion = $state("");
  let precio = $state<number | undefined>(undefined);
  let stock = $state<number | undefined>(undefined);
  let categoria = $state("");
  let email = $state("");
  let verificado = $state(false);
  let loading = $state(false);
  let error = $state("");
  let success = $state("");

  onMount(async () => {
    try {
      const { data, error: err } = await supabase.auth.getUser();
      if (err || !data.user) {
        await goto("/");
        return;
      }
      email = data.user.email ?? "";
      verificado = true;
    } catch {
      await goto("/");
    }
  });

  async function guardarProducto(e: SubmitEvent) {
    e.preventDefault();
    error = "";
    success = "";

    if (!nombre.trim() || !descripcion.trim() || !categoria) {
      error = "Completa todos los campos.";
      return;
    }

    if (precio === undefined || !Number.isFinite(precio) || precio <= 0) {
      error = "El precio debe ser mayor que cero.";
      return;
    }

    if (stock === undefined || !Number.isInteger(stock) || stock < 0 || stock > 2147483647) {
      error = "El stock debe ser un número entero no negativo válido.";
      return;
    }

    loading = true;
    try {
      const { data, error: usuarioError } = await supabase.auth.getUser();

      if (usuarioError || !data.user) {
        error = "Tu sesión no está activa. Inicia sesión nuevamente.";
        verificado = false;
        await goto("/");
        return;
      }

      const { error: err } = await supabase.from(TABLA).insert({
        name: nombre.trim(),
        description: descripcion.trim(),
        price: precio,
        stock: stock,
        category: categoria,
        user_id: data.user.id
      });

      if (err) throw err;

      success = "¡Producto registrado correctamente!";
      nombre = "";
      descripcion = "";
      precio = undefined;
      stock = undefined;
      categoria = "";
    } catch (e: any) {
      error = "No se pudo registrar el producto: " + e.message;
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Product Manager | Productos</title>
</svelte:head>

{#if verificado}
  <Navbar />
  <main class="container py-4 py-md-5" style="max-width: 740px;">
    <div class="mb-4">
      <span class="badge text-bg-primary mb-2">Nuevo registro</span>
      <h1 class="fw-bold h2 mb-1">Registrar producto</h1>
      <p class="text-muted mb-0">Completa la información del producto.</p>
    </div>

    <form onsubmit={guardarProducto} class="card rounded-4 p-4 shadow-sm" novalidate>
      <div class="mb-3">
        <label for="nombre" class="form-label fw-semibold">Nombre</label>
        <input id="nombre" class="form-control" placeholder="Ej. Cuaderno" bind:value={nombre} required />
      </div>

      <div class="mb-3">
        <label for="descripcion" class="form-label fw-semibold">Descripción</label>
        <textarea id="descripcion" class="form-control" rows="3" placeholder="Describe el producto" bind:value={descripcion} required></textarea>
      </div>

      <div class="row">
        <div class="col-md-6 mb-3">
          <label for="precio" class="form-label fw-semibold">Precio ($)</label>
          <input id="precio" type="number" class="form-control" placeholder="0.00" min="0.01" step="any" bind:value={precio} required />
        </div>
        <div class="col-md-6 mb-3">
          <label for="stock" class="form-label fw-semibold">Stock</label>
          <input id="stock" type="number" class="form-control" placeholder="Ej. 10" min="0" step="1" bind:value={stock} required />
        </div>
      </div>

      <div class="mb-4">
        <label for="categoria" class="form-label fw-semibold">Categoría</label>
        <select id="categoria" class="form-select" bind:value={categoria} required>
          <option value="" disabled>Selecciona una categoría</option>
          <option value="Papelería">Papelería</option>
          <option value="Tecnología">Tecnología</option>
          <option value="Alimentos">Alimentos</option>
          <option value="Hogar">Hogar</option>
          <option value="Otros">Otros</option>
        </select>
      </div>

      {#if error}
        <div role="alert" class="alert alert-danger">{error}</div>
      {/if}
      {#if success}
        <div role="status" class="alert alert-info">{success}</div>
      {/if}

      <button type="submit" class="btn btn-primary py-2 fw-semibold" disabled={loading}>
        {loading ? "Guardando..." : "Guardar producto"}
      </button>
    </form>
    <p class="text-muted small mt-3">Registrando como: {email}</p>
  </main>
{:else}
  <p class="text-center mt-5">Verificando sesión...</p>
{/if}

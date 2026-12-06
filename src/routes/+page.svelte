<script lang="ts">
  import supabase from "../lib/supabase";
  import { goto } from "$app/navigation";

  let mode = $state("login"); 
  let email = $state("");
  let password = $state("");
  let confirmPassword = $state("");
  let loading = $state(false);
  let error = $state("");
  let confirmarCorreo = $state(false);

  function traducir(msg: string): string {
    if (msg.includes("Invalid login credentials"))
      return "Correo o contraseña incorrectos.";
    if (msg.includes("Email not confirmed"))
      return "Debes confirmar tu correo antes de entrar.";
    if (msg.includes("already registered"))
      return "Ese correo ya está registrado.";
    if (msg.includes("rate limit"))
      return "Demasiados intentos. Espera unos minutos.";
    if (msg.includes("Password should be"))
      return "La contraseña debe tener al menos 6 caracteres.";
    if (msg.toLowerCase().includes("signups not allowed"))
      return "El registro está desactivado en Supabase.";
    return msg;
  }

  function cambiarModo() {
    mode = mode === "login" ? "register" : "login";
    error = "";
    confirmarCorreo = false;
    password = "";
    confirmPassword = "";
  }

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    error = "";
    confirmarCorreo = false;

    if (mode === "register") {
      if (password.length < 6) {
        error = "La contraseña debe tener al menos 6 caracteres.";
        return;
      }
      if (password !== confirmPassword) {
        error = "Las contraseñas no coinciden.";
        return;
      }
    }

    if (!email.trim() || !password) {
      error = "Ingresa el correo y la contraseña.";
      return;
    }

    loading = true;
    try {
      if (mode === "login") {
        const { error: err } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (err) throw err;
        
        await goto("/home");
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (err) throw err;

        if (
          data.user &&
          data.user.identities &&
          data.user.identities.length === 0
        ) {
          error = "Ese correo ya está registrado. Inicia sesión.";
          return;
        }

        confirmarCorreo = !data.session;
        if (data.session) {
          const { error: salirError } = await supabase.auth.signOut();
          if (salirError) throw salirError;
        }
        mode = "success";
        password = "";
        confirmPassword = "";
      }
    } catch (e: any) {
      error = traducir(e.message || "No se pudo conectar con Supabase.");
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Product Manager | {mode === "success" ? "Registro exitoso" : mode === "login" ? "Iniciar sesión" : "Crear cuenta"}</title>
</svelte:head>

<div class="page d-flex align-items-center justify-content-center min-vh-100">
  <div class="card auth-card shadow-sm rounded-4 p-4 p-md-5">
    {#if mode === "success"}
      <div class="text-center" role="status">
        <div class="brand-label mb-4">PRODUCT MANAGER</div>
        <div class="success-icon mb-4" aria-hidden="true">✓</div>
        <h2 class="fw-bold mb-3">¡Registro exitoso!</h2>
        <p class="text-muted mb-2">Tu cuenta se ha creado correctamente.</p>
        {#if confirmarCorreo}
          <p class="text-muted small mb-4">Confirma tu correo electrónico para activar tu cuenta.</p>
        {:else}
          <p class="text-muted small mb-4">Ya puedes acceder y registrar tus productos.</p>
        {/if}
        <button
          type="button"
          class="btn btn-orange w-100 py-2 rounded-3"
          onclick={cambiarModo}
        >Iniciar sesión</button>
      </div>
    {:else}
      <div class="text-center mb-4">
        <div class="brand-label mb-3">PRODUCT MANAGER</div>
        <h2 class="fw-bold mb-1">
          {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
        </h2>
        <p class="text-muted mb-0">
          {mode === "login"
            ? "Accede para registrar tus productos"
            : "Crea tu cuenta para comenzar"}
        </p>
      </div>

      <form onsubmit={submit}>
        <div class="form-floating mb-3">
          <input
            type="email"
            class="form-control"
            id="email"
            placeholder="correo@ejemplo.com"
            bind:value={email}
            required
          />
          <label for="email">Correo electrónico</label>
        </div>

        <div class="form-floating mb-3">
          <input
            type="password"
            class="form-control"
            id="password"
            placeholder="Contraseña"
            bind:value={password}
            required
          />
          <label for="password">Contraseña</label>
        </div>

        {#if mode === "register"}
          <div class="form-floating mb-3">
            <input
              type="password"
              class="form-control"
              id="confirmPassword"
              placeholder="Confirmar contraseña"
              bind:value={confirmPassword}
              required
            />
            <label for="confirmPassword">Confirmar contraseña</label>
          </div>
        {/if}

        {#if error}
          <div class="alert alert-danger py-2">{error}</div>
        {/if}

        <button
          class="btn btn-orange w-100 py-2 rounded-3"
          type="submit"
          disabled={loading}
        >
          {#if loading}
            <span class="spinner-border spinner-border-sm me-2"
            ></span>Procesando...
          {:else}
            {mode === "login" ? "Entrar" : "Crear cuenta"}
          {/if}
        </button>
      </form>

      <p class="text-center mt-4 mb-0">
        {mode === "login" ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}
        <button
          type="button"
          class="btn btn-link p-0 align-baseline link-orange"
          onclick={cambiarModo}
        >
          {mode === "login" ? "Crear cuenta" : "Inicia sesión"}
        </button>
      </p>
    {/if}
  </div>
</div>

<style>
  .page {
    background: #FFFFFF;
    padding: 24px;
  }
  .brand-label { color: #8D4C28; font-size: .8rem; font-weight: 700; letter-spacing: .12em; }

  .success-icon {
    width: 76px;
    height: 76px;
    margin: 0 auto;
    border-radius: 50%;
    background: #FCE4D2;
    color: #8D4C28;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.4rem;
    font-weight: 700;
  }

  .auth-card {
    width: 100%;
    max-width: 445px;
    border: 1px solid #E5E5E5;
    border-top: 4px solid #F6C5A2;
    background: #F5F5F5;
  }

  .btn-orange {
    background: #F6C5A2;
    border-color: #F6C5A2;
    color: #49301F;
    font-weight: 600;
  }
  .btn-orange:hover,
  .btn-orange:focus,
  .btn-orange:disabled {
    background: #F2B58B;
    border-color: #F2B58B;
    color: #49301F;
  }

  .link-orange {
    color: #8D4C28;
    font-weight: 600;
    text-decoration: none;
  }
  .link-orange:hover {
    color: #6A4028;
    text-decoration: underline;
  }

  .form-control:focus {
    border-color: #F6C5A2;
    box-shadow: 0 0 0 0.2rem rgba(233, 174, 135, 0.25);
  }
</style>
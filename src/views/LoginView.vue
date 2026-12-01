
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { iniciarSesion } = useAuth()

const correo = ref('')
const password = ref('')
const mensaje = ref('')
const error = ref(false)

const acceder = () => {
  const resultado = iniciarSesion(
    correo.value.trim().toLowerCase(),
    password.value
  )

  mensaje.value = resultado.mensaje
  error.value = !resultado.exito

  if (resultado.exito) {
    router.push('/cuenta')
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-card">
      <p class="etiqueta">BRISA.FM · BIENVENIDA</p>

      <h1>Qué bueno <span>verte.</span></h1>

      <p class="descripcion">
        Inicia sesión y vuelve a tu espacio musical.
      </p>

      <form @submit.prevent="acceder">
        <label for="correo">Correo electrónico</label>
        <input
          id="correo"
          v-model="correo"
          type="email"
          placeholder="correo@ejemplo.com"
          required
        />

        <label for="password">Contraseña</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="Tu contraseña"
          required
        />

        <button type="submit">Iniciar sesión ♡</button>
      </form>

      <p v-if="mensaje" class="mensaje" :class="{ error }">
        {{ mensaje }}
      </p>

      <p class="registro-link">
        ¿Todavía no tienes cuenta?
        <RouterLink to="/registro">Regístrate aquí</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 75vh;
  padding: 130px 20px 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff8fb;
  box-sizing: border-box;
}

.login-card {
  width: 100%;
  max-width: 440px;
  padding: 40px;
  background: white;
  border: 1px solid #f3c3d4;
  border-radius: 22px;
  box-shadow: 0 12px 35px rgba(166, 64, 102, 0.10);
  box-sizing: border-box;
}

.etiqueta {
  color: #a64066;
  font-size: 11px;
  letter-spacing: 3px;
  font-weight: bold;
}

h1 {
  font-family: Georgia, serif;
  font-size: 40px;
  font-weight: normal;
  color: #2b1d24;
}

h1 span {
  color: #a64066;
  font-style: italic;
}

.descripcion {
  color: #765c67;
  line-height: 1.6;
  margin-bottom: 28px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  margin-top: 10px;
  color: #4b303a;
  font-size: 13px;
  font-weight: bold;
}

input {
  padding: 13px;
  border: 1px solid #e8c5d3;
  border-radius: 10px;
  outline: none;
  font-size: 14px;
}

input:focus {
  border-color: #a64066;
}

form button {
  margin-top: 20px;
  padding: 14px;
  border: none;
  border-radius: 22px;
  background: linear-gradient(110deg, #ffd6e5, #f3a9c2);
  color: #692d44;
  font-weight: bold;
  cursor: pointer;
}

.mensaje {
  margin-top: 18px;
  color: #387a50;
  font-size: 13px;
}

.mensaje.error {
  color: #bd354e;
}

.registro-link {
  margin-top: 25px;
  text-align: center;
  font-size: 13px;
  color: #765c67;
}

.registro-link a {
  color: #a64066;
  font-weight: bold;
}

@media (max-width: 500px) {
  .login-card {
    padding: 28px 22px;
  }
}
</style>


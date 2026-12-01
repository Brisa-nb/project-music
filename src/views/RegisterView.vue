
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
const telefono = ref('')
const fechaNacimiento = ref('')


const router = useRouter()
const { registrar } = useAuth()

const nombre = ref('')
const correo = ref('')
const password = ref('')
const mensaje = ref('')
const error = ref(false)

const crearCuenta = () => {
  const resultado = registrar(
    nombre.value.trim(),
    correo.value.trim().toLowerCase(),
    telefono.value.trim(),
    fechaNacimiento.value,
    password.value
  )
  

  mensaje.value = resultado.mensaje
  error.value = !resultado.exito

  if (resultado.exito) {
    setTimeout(() => {
      router.push('/cuenta')
    }, 1000)
  }
}
</script>

<template>
  <main class="registro-page">
    <section class="registro-card">
      <p class="etiqueta">BRISA.FM · MI CUENTA</p>

      <h1>Únete a <span>la edición.</span></h1>

      <p class="descripcion">
        Crea tu cuenta y disfruta de tu espacio musical.
      </p>

      <form @submit.prevent="crearCuenta">
        <label for="nombre">Nombre</label>
        <input
          id="nombre"
          v-model="nombre"
          type="text"
          placeholder="Tu nombre"
          required
        />

        <label for="correo">Correo electrónico</label>
        <input
          id="correo"
          v-model="correo"
          type="email"
          placeholder="correo@ejemplo.com"
          required
        />
        <label for="telefono">Número de teléfono</label>
        <input
          id="telefono"
          v-model="telefono"
          type="tel"
          placeholder="9991234567"
          minlength="10"
          maxlength="10"
          pattern="[0-9]{10}"
          title="Ingresa un número de teléfono de 10 dígitos"
          required
        />

        <label for="fechaNacimiento">Fecha de nacimiento</label>
        <input
          id="fechaNacimiento"
          v-model="fechaNacimiento"
          type="date"
          required
        />

        <label for="password">Contraseña</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="Mínimo 6 caracteres"
          minlength="6"
          required
        />

        <button type="submit">Crear mi cuenta ♡</button>
      </form>

      <p v-if="mensaje" :class="{ error }" class="mensaje">
        {{ mensaje }}
      </p>

      <p class="login-link">
        ¿Ya tienes cuenta?
        <RouterLink to="/login">Inicia sesión</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.registro-page {
  min-height: 75vh;
  padding: 130px 20px 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff8fb;
  box-sizing: border-box;
}

.registro-card {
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
  font-size: 38px;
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

.login-link {
  margin-top: 25px;
  text-align: center;
  font-size: 13px;
  color: #765c67;
}

.login-link a {
  color: #a64066;
  font-weight: bold;
}

@media (max-width: 500px) {
  .registro-card {
    padding: 28px 22px;
  }
}
</style>

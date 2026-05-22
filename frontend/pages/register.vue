<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
        Buat akun baru
      </h2>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form class="space-y-6" @submit.prevent="handleRegister">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Nama Lengkap</label>
            <div class="mt-1">
              <input id="name" v-model="name" type="text" required class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Alamat Email</label>
            <div class="mt-1">
              <input id="email" v-model="email" type="email" required class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <div class="mt-1">
              <input id="password" v-model="password" type="password" required class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
          </div>

          <div v-if="error" class="text-red-500 text-sm">
            {{ error }}
          </div>

          <div>
            <button type="submit" :disabled="loading" class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              {{ loading ? 'Mendaftar...' : 'Daftar' }}
            </button>
          </div>
        </form>

        <div class="mt-6 text-center text-sm">
          <NuxtLink to="/login" class="font-medium text-indigo-600 hover:text-indigo-500">
            Sudah punya akun? Login di sini
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Tahap 5: Integrasi Frontend (Validasi Client-Side & Konsumsi API Fetch)
const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const config = useRuntimeConfig()
const router = useRouter()

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  
  try {
    await $fetch(`${config.public.apiBase}/auth/register`, {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        password: password.value
      }
    })
    
    // Jika berhasil, arahkan ke halaman login
    router.push('/login')
  } catch (err) {
    error.value = err.response?._data?.message || 'Terjadi kesalahan saat pendaftaran'
  } finally {
    loading.value = false
  }
}
</script>

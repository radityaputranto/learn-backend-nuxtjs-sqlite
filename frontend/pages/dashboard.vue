<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-xl font-bold text-gray-900">Task Management</h1>
          </div>
          <div class="flex items-center">
            <span v-if="user" class="mr-4 text-gray-700">Halo, {{ user.name }}!</span>
            <button @click="logout" class="bg-red-50 text-red-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-red-100">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Form Tambah Task -->
        <div class="bg-white shadow overflow-hidden sm:rounded-lg mb-6 p-6">
          <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Tambah Tugas Baru</h3>
          <form @submit.prevent="handleCreateTask" class="flex gap-4">
            <input v-model="newTaskTitle" type="text" placeholder="Apa yang ingin Anda kerjakan?" required class="flex-1 appearance-none border border-gray-300 rounded-md py-2 px-4 bg-white text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            <button type="submit" :disabled="loadingTask" class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Tambah
            </button>
          </form>
        </div>

        <!-- Daftar Task -->
        <div class="bg-white shadow overflow-hidden sm:rounded-md">
          <ul class="divide-y divide-gray-200">
            <li v-if="tasks.length === 0" class="p-6 text-center text-gray-500">
              Belum ada tugas. Mulai tambahkan tugas di atas!
            </li>
            <li v-for="task in tasks" :key="task.id" class="px-6 py-4 flex items-center justify-between">
              <div class="flex items-center">
                <input type="checkbox" :checked="task.isCompleted" @change="toggleTask(task)" class="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer" />
                <span :class="{'line-through text-gray-400': task.isCompleted, 'text-gray-900': !task.isCompleted}" class="ml-3 text-lg font-medium">
                  {{ task.title }}
                </span>
              </div>
              <button @click="deleteTask(task.id)" class="text-red-500 hover:text-red-700 text-sm font-medium">
                Hapus
              </button>
            </li>
          </ul>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
// Tahap 5: Integrasi Frontend Backend (CRUD Full Stack)
const { user, token, checkAuth, logout } = useAuth()
const config = useRuntimeConfig()

const tasks = ref([])
const newTaskTitle = ref('')
const loadingTask = ref(false)

// Ambil data task dari backend
const fetchTasks = async () => {
  try {
    const response = await $fetch(`${config.public.apiBase}/tasks`, {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    tasks.value = response.data
  } catch (error) {
    console.error('Gagal mengambil tugas', error)
  }
}

// Buat task baru
const handleCreateTask = async () => {
  if (!newTaskTitle.value) return
  
  loadingTask.value = true
  try {
    await $fetch(`${config.public.apiBase}/tasks`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token.value}` },
      body: { title: newTaskTitle.value }
    })
    newTaskTitle.value = ''
    await fetchTasks() // Refresh daftar tugas
  } catch (error) {
    console.error('Gagal membuat tugas', error)
  } finally {
    loadingTask.value = false
  }
}

// Update status task
const toggleTask = async (task) => {
  try {
    await $fetch(`${config.public.apiBase}/tasks/${task.id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token.value}` },
      body: { isCompleted: !task.isCompleted }
    })
    await fetchTasks() // Refresh
  } catch (error) {
    console.error('Gagal update tugas', error)
  }
}

// Hapus task
const deleteTask = async (taskId) => {
  if (!confirm('Yakin ingin menghapus tugas ini?')) return
  
  try {
    await $fetch(`${config.public.apiBase}/tasks/${taskId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token.value}` }
    })
    await fetchTasks() // Refresh
  } catch (error) {
    console.error('Gagal menghapus tugas', error)
  }
}

// Proteksi halaman dan fetch data saat di-mount
onMounted(async () => {
  const isAuthenticated = await checkAuth()
  if (isAuthenticated) {
    fetchTasks()
  }
})
</script>

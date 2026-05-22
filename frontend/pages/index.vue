<template>
  <div></div>
</template>

<script setup>
// Redirect ke dashboard jika sudah login, atau ke login jika belum
const router = useRouter()
onMounted(() => {
  const token = useCookie('auth_token').value
  if (token) {
    router.push('/dashboard')
  } else {
    router.push('/login')
  }
})
</script>

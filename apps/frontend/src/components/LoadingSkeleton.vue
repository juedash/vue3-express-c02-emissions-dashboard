<template>
  <div class="min-h-screen">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div 
        v-for="i in 4" 
        :key="i" 
        class="card bg-gray-400 h-32 animate-pulse" 
      />
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
      <div 
        v-for="i in 3" 
        :key="i" 
        class="card bg-gray-400 h-48 animate-pulse" 
      />
    </div>
  </div>
</template>
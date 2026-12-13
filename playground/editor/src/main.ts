import { createApp } from 'vue'
import { createPinia } from 'pinia'

import '@10coding-resume/components/style.css'
import '@10coding-resume/renderer/style.css'
import '@10coding-resume/editor/style.css'

import App from './App.vue'
import './style.css'

createApp(App).use(createPinia()).mount('#app')

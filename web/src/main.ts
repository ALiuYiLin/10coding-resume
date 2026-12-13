import { createApp } from 'vue'

import '@10coding-resume/components/style.css'
import '@10coding-resume/renderer/style.css'
import '@10coding-resume/editor/style.css'

import App from './App.vue'
import router from './router'
import { pinia } from './stores'
import './styles/main.css'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')

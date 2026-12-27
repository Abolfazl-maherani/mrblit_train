import { createApp } from 'vue'

import App from '@/App.vue'
import router from '@/router'
import '@/assets/main.css'
import { axiosPlugin } from '@/plugins/axios.ts'
import { toastPlugin } from '@/plugins/toast'

const app = createApp(App)

app.use(router)
app.use(axiosPlugin)
app.use(toastPlugin)

app.mount('#app')

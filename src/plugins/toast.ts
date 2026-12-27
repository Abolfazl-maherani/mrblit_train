import Vue3Toastify, { toast, type ToastContainerOptions } from 'vue3-toastify'
import type { Plugin } from 'vue'
import 'vue3-toastify/dist/index.css'

const toastOptions: ToastContainerOptions = {
  autoClose: 3000,
  rtl: true,
  position: toast.POSITION.TOP_RIGHT,
  theme: toast.THEME.COLORED,
  clearOnUrlChange: false,
  pauseOnHover: true,
  newestOnTop: true,
}

export const toastPlugin: Plugin = {
  install(app) {
    app.use(Vue3Toastify, toastOptions)
  },
}

export { toast }

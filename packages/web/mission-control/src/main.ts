import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./components/app.vue";
import router from "./router";

// Add the necessary CSS/JS imports for Bootstrap
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";

createApp(App)
  .use(router)
  .use(createPinia())
  .mount("#app");
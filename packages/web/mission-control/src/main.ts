import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./components/app.vue";
import router from "./router";

// Add the necessary CSS/JS imports for Bootstrap
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// Import forms packages styles
// TODO: Configure dev environment to handle CSS imports from packages
// Or, create a separate CSS file that imports all necessary styles
//import "@forms/core/dist/style.css";
//import "@forms/form-viewer/dist/style.css";

//import "@forms/citation/dist/style.css";

createApp(App)
  .use(router)
  .use(createPinia())
  .mount("#app");
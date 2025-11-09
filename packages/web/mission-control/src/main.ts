import { createApp } from "vue";
import App from "./components/app.vue";
import router from "./router";

import { WorkbenchBootstrapper } from "@forms/workbench";

// Add the necessary CSS/JS imports for Bootstrap
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";

await WorkbenchBootstrapper.start({ useNcic: true, useTicketBook: true, useViolationLookup: true });

// Import forms packages styles
// TODO: Configure dev environment to handle CSS imports from packages
// Or, create a separate CSS file that imports all necessary styles
//import "@forms/core/dist/style.css";
//import "@forms/form-viewer/dist/style.css";

//import "@forms/citation/dist/style.css";
 
createApp(App)
  .use(router)
  .mount("#app");
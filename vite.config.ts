import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        keycloakify({
            accountThemeImplementation: "none",
            // NOTE: This is just to enable theses keys to be overwrote from the Keycloak 
            // admin console.  
            kcContextExclusionsFtl: `
                <@addToXKeycloakifyMessagesIfMessageKey str="rewardEligibility_US" />
                <@addToXKeycloakifyMessagesIfMessageKey str="rewardEligibility_Mexico" />
                <@addToXKeycloakifyMessagesIfMessageKey str="rewardEligibility_Canada" />
                <@addToXKeycloakifyMessagesIfMessageKey str="rewardEligibility_Other" />
            `
        })
    ]
});

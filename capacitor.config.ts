import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.biohopi.erangelstrike",
  appName: "Erangel Strike",
  webDir: "dist",
  server: {
    androidScheme: "https",
    cleartext: false
  },
  android: {
    allowMixedContent: false
  }
};

export default config;

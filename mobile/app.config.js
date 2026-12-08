import appJson from "./app.json";

export default ({ config }) => ({
  ...appJson.expo,
  ...config,
  android: {
    ...appJson.expo.android,
    ...config.android,
    // EAS file environment variable points to the uploaded google-services.json.
    // Local development falls back to the ignored file in this directory.
    googleServicesFile: process.env.GOOGLE_SERVICES_JSON || "./google-services.json"
  }
});

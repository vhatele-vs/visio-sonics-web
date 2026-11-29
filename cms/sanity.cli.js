import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "bhdds6xi",
    dataset: "production",
  },
  deployment: { autoUpdates: false },
});

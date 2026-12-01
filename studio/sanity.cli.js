import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  deployment: {
    appId: 'eoejlwj9v38wrthus3ygplbj',
  },
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
});

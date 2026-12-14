import type { StorybookConfig } from "@storybook/react-vite";

// Nothing imports react-docgen, but the props tables of the Docs pages depend on it: Storybook
// reads props with the TypeScript compiler API, which TypeScript 7 does not have, and falls back
// to react-docgen only when it is installed. Storybook 12 drops that fallback. Storybook 11 already
// reads TypeScript 7.1, so raising `typescript` to a stable 7.1 ends the need for react-docgen.

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  // The sidebar opens on the pages, then goes from the largest components to the smallest.
  storySorts: [{ order: ["Pages", "Site", "Posts", "Lists", "Text", "Search"] }],
  // The Vite configuration sits beside Storybook because nothing else here is built with Vite.
  framework: {
    name: "@storybook/react-vite",
    options: { builder: { viteConfigPath: ".storybook/vite.config.ts" } },
  },
  // The container binds 0.0.0.0; only the host's browser may reach it.
  core: { disableTelemetry: true, allowedHosts: ["localhost", "127.0.0.1"] },
};

export default config;

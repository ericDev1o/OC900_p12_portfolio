import type { LogoKey } from '@/custom/types/LogoKey';

export const basePath = import.meta.env.BASE_URL || '/';
export const logosPaths = 'logos/';
const fullPath = basePath + logosPaths;

export const logos: Record<LogoKey, string> = {
  HTML: `${fullPath}HTML5.webp`,
  CSS: `${fullPath}CSS3.webp`,
  SCSS: `${fullPath}SCSS.webp`,
  tailwindCSS: `${fullPath}tailwindCSS.webp`,
  vite: `${fullPath}vite.webp`,
  JS: `${fullPath}JS.webp`,
  TS: `${fullPath}TS.webp`,
  jest: `${fullPath}jest.webp`,
  react: `${fullPath}react.webp`,
  reactRouter: `${fullPath}reactRouter.webp`,
  redux: `${fullPath}redux.webp`,
  lighthouse: `${fullPath}lighthouse.webp`,
  GTmetrix: `${fullPath}GTmetrix.webp`,
  WAvE: `${fullPath}WAvE.webp`,
  axeDevTool: `${fullPath}axeDevTool.webp`,
  greenITanalysis: `${fullPath}greenITanalysis.webp`,
  stylelint: `${fullPath}stylelint.webp`,
  playwright: `${fullPath}playwright.webp`,
  linkedIn: `${fullPath}linkedIn.webp`,
  linkedInRetina: `${fullPath}linkedIn_w90px.webp`,
  gitHub: `${fullPath}gitHub.webp`,
  gitHubRetina: `${fullPath}gitHub_w78px.webp`,
  E: `${fullPath}logo.webp`,
  Eretina: `${fullPath}logo_w23px.webp`,
  feedly: `${fullPath}feedly.webp`,
  notion: `${fullPath}notion.webp`,
  excalidraw: `${fullPath}excalidraw.webp`,
  docker: `${fullPath}docker.webp`,
  cypress: `${fullPath}cypress.webp`,
  xUnit: `${fullPath}xUnit.webp`,
  openAPI: `${fullPath}openAPI.webp`,
  SQLServer: `${fullPath}SQLServer.webp`,
  Csharp: `${fullPath}Csharp.webp`,
  dotnet: `${fullPath}dotnet.webp`,
  EFCore: `${fullPath}EFCore.webp`,
  wordPress: `${fullPath}wordPress.webp`,
  copilot: `${fullPath}copilot.webp`,
  biome: `${fullPath}biome.webp`
};

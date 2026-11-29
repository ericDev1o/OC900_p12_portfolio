import { logos } from '../config/logoPathsConfig';
import type { LogoKey } from '../custom/types/LogoKey';

export function getLogoURI(key: LogoKey): string | undefined {
  const fileFullPath = logos[key];
  return fileFullPath ? `${fileFullPath}` : undefined;
}

/**
 * TypeScript declarations for browser Trusted Types API (not in default types).
 */

interface TrustedTypePolicy {
  createHTML(string: string): string;
  createScript(string: string): string;
  createScriptURL(string: string): string;
}

interface TrustedTypePolicyFactory {
  createPolicy(policyName: string, policy: TrustedTypePolicy): TrustedTypePolicy;
}

interface Window {
  trustedTypes?: {
    createPolicy: (name: string, policy: TrustedTypePolicy) => TrustedTypePolicy;
    defaultPolicy?: TrustedTypePolicy;
  };
}

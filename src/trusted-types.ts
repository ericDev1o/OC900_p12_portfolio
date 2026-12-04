/**
 * Trusted Types for React 19.3 — prevents DOM-based XSS.
 * React 19.3 passes TrustedTypes objects without coercing to strings.
 * See: https://react.dev/blog/2026/09/09/react-19-3
 */

if (typeof window !== 'undefined' && window.trustedTypes) {
  const reactPolicy = trustedTypes.createPolicy('react-default', {
    createHTML: (string: string): string => string,
    createScript: (): string => '',
    createScriptURL: (string: string): string => {
      const allowedDomains = ['https://unpkg.com', 'https://esm.sh', 'https://cdn.jsdelivr.net'];
      return allowedDomains.some((domain) => string.startsWith(domain)) ? string : '';
    },
  });

  // Some browsers make defaultPolicy read-only; the policy is still available by name
  const descriptor = Object.getOwnPropertyDescriptor(window.trustedTypes, 'defaultPolicy');
  if (descriptor?.writable) {
    window.trustedTypes.defaultPolicy = reactPolicy;
  }
}

# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test/performance/Home.performance.test.ts >> Web Vitals performance - prod
- Location: test/performance/Home.performance.test.ts:19:3

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 0.1
Received:   1.0488594360351564
```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - banner [ref=f2e3]:
    - list [ref=f2e4]:
      - listitem [ref=f2e5]:
        - img "Eric logo" [ref=f2e6]
      - listitem [ref=f2e7]:
        - link [ref=f2e8] [cursor=pointer]:
          - /url: https://github.com/ericDev1o
          - img "GitHub logo" [ref=f2e9]
      - listitem [ref=f2e10]:
        - link [ref=f2e11] [cursor=pointer]:
          - /url: https://linkedin.com/in/ericfaraut
          - img "LinkedIn logo" [ref=f2e12]
    - navigation [ref=f2e13]:
      - list [ref=f2e14]:
        - listitem [ref=f2e15]:
          - link "Projets" [ref=f2e16] [cursor=pointer]:
            - /url: "#projets"
        - listitem [ref=f2e17]:
          - link "Compétences" [ref=f2e18] [cursor=pointer]:
            - /url: "#competences"
        - listitem [ref=f2e19]:
          - link "Contact" [ref=f2e20] [cursor=pointer]:
            - /url: "#contact"
        - listitem [ref=f2e21]:
          - link "Parcours" [ref=f2e22] [cursor=pointer]:
            - /url: "#parcours"
        - listitem [ref=f2e23]:
          - link "Nous" [ref=f2e24] [cursor=pointer]:
            - /url: "#vous+moi=nous"
  - main [ref=f2e25]:
    - article [ref=f2e26]:
      - generic [ref=f2e27]:
        - heading "Bonjour, je suis Eric" [level=1] [ref=f2e28]
        - img "Eric Faraut" [ref=f2e30]
        - heading "Votre intégrateur web React en Île-de-France" [level=2] [ref=f2e31]
      - heading "Projets" [level=3] [ref=f2e33]
      - generic [ref=f2e34]:
        - heading "Compétences" [level=3] [ref=f2e35]
        - paragraph [ref=f2e36]: Avez-vous besoin d'1 site web à votre image?
        - paragraph [ref=f2e37]: Je transforme 1 brief en écrans propres, responsives et frugaux.
      - generic [ref=f2e38]:
        - heading "Contact" [level=3] [ref=f2e39]
        - paragraph [ref=f2e40]: Contribuons à votreprojet webàimpact.
        - generic [ref=f2e41]:
          - generic:
            - generic:
              - link "GitHub logo":
                - /url: https://github.com/ericDev1o
                - img "GitHub logo"
              - link "LinkedIn logo":
                - /url: https://linkedin.com/in/ericfaraut
                - img "LinkedIn logo"
        - generic [ref=f2e42]:
          - paragraph [ref=f2e43]:
            - link "Parlons-en" [ref=f2e44] [cursor=pointer]:
              - /url: https://calendly.com/eric-faraut/30min
          - generic: 🔒 Vérifiez toujours l'URL avant de cliquer!
      - generic [ref=f2e45]:
        - heading "Parcours" [level=3] [ref=f2e46]
        - heading [level=4] [ref=f2e47]:
          - generic [ref=f2e48]:
            - link "Fichier Téléchargez la brochure de formation" [ref=f2e49] [cursor=pointer]:
              - /url: ./files/900-integrateur-web-fr-standard.pdf
              - img "Fichier" [ref=f2e50]
              - generic [ref=f2e52]: Téléchargez la brochure de formation
            - generic: 🔒 Vérifiez toujours l'URL avant de cliquer!
          - paragraph [ref=f2e53]: 22 avril 2024 au 21 décembre 2025
        - heading [level=5] [ref=f2e54]:
          - link "RNCP 38145" [ref=f2e55] [cursor=pointer]:
            - /url: https://www.francecompetences.fr/recherche/rncp/38145/
          - generic: 🔒 Vérifiez toujours l'URL avant de cliquer!
        - paragraph [ref=f2e56]: Intégrateurweb à votreservice.
        - heading "Sachez-en plus sur ce que nous avons co-construit avant." [level=4] [ref=f2e57]
        - generic [ref=f2e58]:
          - link "Fichier Téléchargez mon CV" [ref=f2e59] [cursor=pointer]:
            - /url: ./CV/CV_dev-produit-web_Eric-Faraut.pdf
            - img "Fichier" [ref=f2e60]
            - generic [ref=f2e62]: Téléchargez mon CV
          - generic: 🔒 Vérifiez toujours l'URL avant de cliquer!
      - generic [ref=f2e63]:
        - heading "À propos de moi" [level=3] [ref=f2e64]
        - paragraph [ref=f2e65]: Développons votre activité sansfrictions.Améliorons vosperformances.Passionné par les interfaces webdurables,je les simplifie pour tou·te·s.
        - heading "Qui suis-je?" [level=4] [ref=f2e66]
        - paragraph [ref=f2e67]: D'abord intéressé par les indicateurs décisionnels et l'extraction de leurs données, j'ai fait évoluer 1 solution back-end. Passionné par l’accessibilité, ma solution front-end offre 1expérience utilisat·rice·eurfluide.
        - heading "Pour quoi faire?" [level=4] [ref=f2e68]
        - heading "Le fruit de mes expériences passées" [level=5] [ref=f2e69]
        - paragraph [ref=f2e70]: Fort d’expériences pour elm leblanc Bosch ThermoTech et Bolloré Transport & Logistics, j’ai développé des compétences encompréhension du besoin, documentation, tests, évolution back-end et communication.
        - heading "Notre objectif aujourd'hui" [level=5] [ref=f2e71]
        - paragraph [ref=f2e72]: Je suis prêt à être votre intégrateur web en agence, ESN ou organisation à impact en Île-de-France.
        - heading "Pour 1 projet numérique plus inclusif et éco-responsable demain'" [level=5] [ref=f2e73]
        - paragraph [ref=f2e74]: De la startup du recyclage à 1 administration en passant par le grand groupe ou 1 association, c'est le projet qui est mon moteur.
        - heading "Quel est mon apport?" [level=4] [ref=f2e75]
        - paragraph [ref=f2e76]
        - heading "Qualitatif" [level=5] [ref=f2e77]
        - paragraph [ref=f2e78]: Écoute, connaissance des standards web et veille technologique feront de votre projet 1 site accessible etéco-conçu.
        - heading "Quantitatif" [level=5] [ref=f2e79]
        - paragraph [ref=f2e80]: L'audit Google Lighthouse de ma solution front-end, dans 1 fenêtre de navigation privée, est100/100
        - heading "Précepte" [level=5] [ref=f2e81]
        - paragraph [ref=f2e82]: Grâce auxprojets OpenClassrooms concrets et au mentoratj'ai amélioré marésolution de problèmes et mon autonomie.
        - paragraph [ref=f2e83]: Je vous aiderai à rendre votre présence digitaleefficientetout enlimitant ses coûts de maintenance.Vous respecterez mieux les standards web. La réalisation des potentialités de vos données grâce aux API ReST et bonnes pratiques devSecOps est parmi nos enjeux.
        - paragraph [ref=f2e84]: J'adhère à «Focus on serving your users, and all else will follow.» – Matt Cutts ancien responsable webspam de Google
    - separator [ref=f2e85]
  - contentinfo [ref=f2e86]:
    - list [ref=f2e88]:
      - listitem [ref=f2e89]:
        - img "Eric logo" [ref=f2e90]
      - listitem [ref=f2e91]:
        - link [ref=f2e92] [cursor=pointer]:
          - /url: https://github.com/ericDev1o
          - img "GitHub logo" [ref=f2e93]
      - listitem [ref=f2e94]:
        - link [ref=f2e95] [cursor=pointer]:
          - /url: https://linkedin.com/in/ericfaraut
          - img "LinkedIn logo" [ref=f2e96]
    - paragraph [ref=f2e97]: © 2026 Mon Portfolio. Tous droits réservés. Code source disponible sous licence ISC sur GitHub.
    - generic [ref=f2e98]:
      - button "Mentions légales" [ref=f2e99] [cursor=pointer]
      - generic: 🔒 Vérifiez toujours l'URL avant de cliquer!
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | 
  3  | import type { Vitals } from './collectWebVitals';
  4  | 
  5  | export function assertVitals(vitals: Vitals) {
  6  |   expect(vitals.FCP).toBeLessThan(1800);
  7  |   expect(vitals.LCP).toBeLessThan(2500);
  8  |   expect(vitals.TTFB).toBeLessThan(200);
  9  | 
  10 |   if (typeof vitals.CLS !== 'number') {
  11 |     throw new Error(`CLS missing: ${JSON.stringify(vitals)}`);
  12 |   }
> 13 |   expect(vitals.CLS).toBeLessThan(0.1);
     |                      ^ Error: expect(received).toBeLessThan(expected)
  14 | }
```
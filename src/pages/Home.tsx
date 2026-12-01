import { lazy, Suspense, useRef } from 'react';
import LazyLoadWrapper from '../components/containers/LazyLoadWrapper';
import LazySkills from '../components/containers/LazySkills';
import useIntersectionObserver from '../components/hooks/useIntersectionObserver';
import { useSkillsLogo } from '../components/hooks/useSkillsLogo';
import Link from '../components/UI/Link';
import LinkClickWarning from '../components/UI/LinkClickWarning';
import LogoLinkHomeContact from '../components/UI/LogoLinkHomeContact';
import Section from '../components/UI/Section';
import Span from '../components/UI/Span';
import Title from '../components/UI/Title';

const Portfolio = lazy(() => import('../components/containers/Portfolio'));

export default function Home() {
  const basePath = import.meta.env.BASE_URL || '/';
  const CVPath = `${basePath}CV/CV_dev-produit-web_Eric-Faraut.pdf`;
  const photoPath = `${basePath}CV/photoCV_w100px.webp`;
  const photoPathRetina = `${basePath}CV/photoCV_w150px.webp`;
  const trainingPath = `${basePath}files/900-integrateur-web-fr-standard.pdf`;

  const projectsPath = 'projects/';
  const { getLogoURI } = useSkillsLogo();

  const linkedinLogo = getLogoURI('linkedIn');
  const githubLogo = getLogoURI('gitHub');

  const refPortfolio = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(refPortfolio);

  return (
    <main>
      <article>
        <Section>
          <h1
            className="
              pt-20 
              text-5xl 
              leading-loose"
          >
            Bonjour, je suis Eric
          </h1>
          <div
            className="
              mt-8 
              flex
              justify-center"
          >
            <img
              src={photoPath}
              srcSet={`${photoPath} 1x, ${photoPathRetina} 1.5x`}
              width="100px"
              height="134px"
              alt="Eric Faraut"
            />
          </div>
          <h2
            className="
              pt-12
              text-4xl
              leading-loose"
          >
            Votre intégrateur
            <Span color="violet"> web </Span>
            React en Île-de-France
          </h2>
        </Section>
        <Section ref={refPortfolio}>
          <Title level={3} id="projets">
            Projets
          </Title>
          <div aria-live="polite">
            {isVisible && (
              <Suspense fallback={null}>
                <Portfolio projectsPath={projectsPath} />
              </Suspense>
            )}
          </div>
        </Section>
         <Section>
          <Title level={3} id="competences">
            Compétences
          </Title>
          <p className="text-xl">Avez-vous besoin d'1 site web à votre image?</p>
          <p
            className="
            pt-10 
            pb-10 
            text-xl"
          >
            Je transforme 1 brief en écrans propres, responsives et frugaux.
          </p>
          <LazySkills />
        </Section>
        <Section>
          <Title level={3} id="contact">
            Contact
          </Title>
          <p
            className="
            pt-8 
            pb-16 
            text-2xl"
          >
            Contribuons à votre
            <Span color="orange">projet web</Span>à<Span color="green">impact.</Span>
          </p>
          <LazyLoadWrapper>
            <div
              className="
              flex
              flex-wrap
              justify-center
              items-center"
            >
              <LogoLinkHomeContact
                href="https://github.com/ericDev1o"
                src={githubLogo}
                altText="GitHub logo"
                classNameImageWidthHeight="
                  w-[25px] 
                  h-[24px]"
              />
              <LogoLinkHomeContact
                href="https://linkedin.com/in/ericfaraut"
                src={linkedinLogo}
                altText="LinkedIn logo"
                classNameImageWidthHeight="
                w-[29px] 
                h-[24px]"
              />
            </div>
          </LazyLoadWrapper>
          <div
            className="
            group
            relative"
          >
            <p
              className="
              pt-8 
              pb-16 
              text-2xl"
            >
              <Link
                href="https://calendly.com/eric-faraut/30min"
                text="Parlons-en"
              />
            </p>
            <LinkClickWarning />
          </div>
        </Section>
        <Section>
          <Title level={3} id="parcours">
            Parcours
          </Title>
          <Title level={4}
            className="
              pt-2
              pb-8 
              text-2xl
              leading-loose"
          >
            <div
              className="
              group
              relative"
            >
              <a
                href={trainingPath}
                target="_blank"
                rel="noopener noreferrer"
                class="
                  inline-flex 
                  items-center 
                  text-blue-300  
                  no-underline
                  transition-transform 
                  transition-shadow 
                  duration-600 
                  ease-in-out 
                  hover:scale-110 
                  hover:brightness-110 
                  hover:shadow-lg
                  motion-reduce:transition-none 
                  motion-reduce:transform-none 
                  focus-visible:ring-4 
                  focus-visible:ring-blue-300 
                  focus-visible:ring-offset-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width={48}
                  height={48}
                  fill="currentcolor"
                >
                  <title>Fichier</title>
                  <path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z" />
                </svg>
                <span
                  class="
                    underline 
                    text-blue-300 
                    transition-colors 
                    duration-600 
                    ease-in-out 
                    hover:text-blue-600"
                >
                  Téléchargez la brochure de formation
                </span>
              </a>
              <LinkClickWarning />
            </div>
            <p
              className="
              pt-4 
              pb-4 
              text-2xl"
            >
              22 avril 2024 au 21 décembre 2025
            </p>
          </Title>
          <Title level={5}
            className="
            text-2xl
            mx-2
            group
            relative"
          >
            <Link href="https://www.francecompetences.fr/recherche/rncp/38145/" text="RNCP 38145" />
            <LinkClickWarning />
          </Title>
          <p
            className="
            pt-4 
            pb-4 
            text-2xl"
          >
            <Span color="violet">Intégrateur</Span>
            web à votre
            <Span color="violet">service.</Span>
          </p>
          <Title level={4}>
            Sachez-en plus sur ce que nous avons co-construit avant.
          </Title>
            <div
              className="
              group
              relative"
            >
              <a
                href={CVPath}
                target="_blank"
                rel="noopener noreferrer"
                className="
                pt-8 
                inline-flex 
                items-center 
                text-blue-300  
                no-underline
                motion-safe:transition-transform 
                motion-safe:duration-600 
                motion-safe:ease-in-out 
                motion-safe:hover:scale-110 
                hover:brightness-110 
                hover:shadow-lg
                focus-visible:ring-4 
                focus-visible:ring-blue-300 
                focus-visible:ring-offset-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width={48}
                  height={48}
                  fill="currentcolor"
                >
                  <title>Fichier</title>
                  <path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z" />
                </svg>
                <span
                  className="
                  underline 
                  text-blue-300 
                  transition-colors 
                  duration-600 
                  ease-in-out 
                  hover:text-blue-600"
                >
                  Téléchargez mon CV
                </span>
              </a>
              <LinkClickWarning />
            </div>
        </Section>
        <Section>
          <Title level={3} id="vous+moi=nous">
            À propos de moi
          </Title>
          <p
            className="
            pt-4
            max-w-[65ch] 
            mx-auto"
          >
            Développons votre activité sans
            <span
              className="
              mx-2 
              font-extrabold"
            >
              frictions.
            </span>
            Améliorons vos
            <Span color="orange">performances.</Span>
            Passionné par les interfaces web
            <Span color="green">durables,</Span>
            je les simplifie pour tou·te·s.
          </p>
          <Title level={4}>Qui suis-je?</Title>
          <p
            className="
            max-w-[65ch] 
            mx-auto"
          >
            D'abord intéressé par les indicateurs décisionnels et l'extraction de leurs données,
            j'ai fait évoluer 1 solution back-end. Passionné par l’accessibilité, ma solution
            front-end offre 1
            <span
              className="
              mx-2 
              font-extrabold"
            >
              expérience utilisat·rice·eur
            </span>
            fluide.
          </p>
          <Title level={4}>Pour quoi faire?</Title>
          <Title level={5}>Le fruit de mes expériences passées</Title>
          <p
            className="
            pb-10 
            max-w-[65ch] 
            mx-auto"
          >
            Fort d’expériences pour elm leblanc Bosch ThermoTech et Bolloré Transport & Logistics,
            j’ai développé des compétences en
            <Span color="green">
              compréhension du besoin, documentation, tests, évolution back-end et communication.
            </Span>
          </p>
          <Title level={5}>Notre objectif aujourd'hui</Title>
          <p
            className="
            pb-10 
            max-w-[65ch] 
            mx-auto"
          >
            Je suis prêt à être votre intégrateur web en agence, ESN ou organisation à impact en
            Île-de-France.
          </p>
          <Title level={5}>Pour 1 projet numérique plus inclusif et éco-responsable demain'</Title>
          <p
            className="
            max-w-[65ch] 
            mx-auto"
          >
            De la startup du recyclage à 1 administration en passant par le grand groupe ou 1
            association, c'est le projet qui est mon moteur.
          </p>
          <Title level={4}>Quel est mon apport?</Title>
          <p className="pb-3"></p>
          <Title level={5}>Qualitatif</Title>
          <p
            className="
            pb-6 
            max-w-[65ch] 
            mx-auto"
          >
            Écoute, connaissance des standards web et veille technologique feront de votre projet 1
            site accessible et
            <Span color="green">éco-conçu.</Span>
          </p>
          <Title level={5}>Quantitatif</Title>
          <p
            className="
            pb-8 
            max-w-[65ch] 
            mx-auto"
          >
            L'audit Google Lighthouse de ma solution front-end, dans 1 fenêtre de navigation privée,
            est
            <Span color="orange">100/100</Span>
          </p>
          <Title level={5}>Précepte</Title>
          <p>
            Grâce aux
            <span
              className="
              mx-2 
              font-extrabold"
            >
              projets OpenClassrooms concrets et au mentorat
            </span>
            j'ai amélioré ma
            <span
              className="
              mx-2 
              font-extrabold"
            >
              résolution de problèmes et mon autonomie.
            </span>
          </p>
          <p
            className="
            max-w-[65ch] 
            mx-auto"
          >
            Je vous aiderai à rendre votre présence digitale
            <Span color="orange">efficiente</Span>
            tout en
            <Span color="green">limitant ses coûts de maintenance.</Span>
            Vous respecterez mieux les standards web. La réalisation des potentialités de vos
            données grâce aux API ReST et bonnes pratiques devSecOps est parmi nos enjeux.
          </p>
          <p
            className="
            pt-4 
            max-w-[65ch] 
            mx-auto"
          >
            J'adhère à «
            <span
              className="
              mx-2 
              font-extrabold "
            >
              Focus on serving your users, and all else will follow.
            </span>
            » – Matt Cutts ancien responsable webspam de Google
          </p>
        </Section>
      </article>
      <hr
        className="
        my-16 
        h-px 
        border-0 
        bg-gray-600"
      />
    </main>
  );
}

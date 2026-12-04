import HeadFootLogos from '../containers/HeadFootLogos';

import LinkNav from './LinkNav';

export default function Header() {
  return (
    <header
      className="
        px-6 
        flex 
        justify-between
        items-center"
    >
      <HeadFootLogos />
      <nav
        className="
            py-8
            sticky 
            top-0 
            z-50 
            bg-slate-800 
            shadow-sm
            "
      >
        <ul
          className="
                flex
                flex-col
                md:flex-row 
                justify-between
            "
        >
          <li>
            <LinkNav href="#projets" text="Projets" />
          </li>
          <li>
            <LinkNav href="#competences" text="Compétences" />
          </li>
          <li>
            <LinkNav href="#contact" text="Contact" />
          </li>
          <li>
            <LinkNav href="#parcours" text="Parcours" />
          </li>
          <li>
            <LinkNav href="#vous+moi=nous" text="Nous" />
          </li>
        </ul>
      </nav>
    </header>
  );
}

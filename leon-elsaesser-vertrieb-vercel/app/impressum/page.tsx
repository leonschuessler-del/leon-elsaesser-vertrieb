import Link from "next/link";
import { Logo } from "../page";
export default function Impressum(){return <main><header className="topbar pagebar"><Link href="/"><Logo /></Link></header><article className="legal"><p className="eyebrow">Rechtliches</p><h1>Impressum</h1><h2>Angaben gemäß § 5 DDG</h2><p>Leon Elsässer<br />Am Klingengraben 4<br />63849 Leidersbach</p><h2>Kontakt</h2><p>Telefon: +49 1515 9477787<br/>E-Mail: leonelsasser59@gmail.com</p><Link className="text-link" href="/">← Zur Startseite</Link></article></main>}

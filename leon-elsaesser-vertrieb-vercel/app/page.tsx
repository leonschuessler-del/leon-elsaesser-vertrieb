import Link from "next/link";
import HomeExperience from "./HomeExperience";

export function Logo(){return <span className="brand-wordmark"><b>LEON</b><small>ELSÄSSER</small></span>}
export function Footer(){return <footer><Logo/><p>© 2026 Leon Elsässer</p><a href="mailto:leonelsasser59@gmail.com">leonelsasser59@gmail.com</a><nav><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></nav></footer>}
export default function Home(){return <HomeExperience/>}

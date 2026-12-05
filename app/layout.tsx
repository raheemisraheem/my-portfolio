import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Abdul Raheem — Full Stack Developer',description:'Full stack developer in Hyderabad. Selected work, engineering and experiments.',openGraph:{title:'Abdul Raheem — Developer',description:'Building useful digital experiences.',images:['/portrait.webp']}};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="en" data-theme="light"><body>{children}</body></html>}

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import ButtonSidebar from './components/button_sidebar';
import ButtonTest from "./components/button_test";
import ButtonCard from "./components/button_card";
import SocialCard from "./components/social_card"; 
import UserMenu from "./components/user_menu";

export const metadata = {
  title: 'My Layout App',
  description: 'Example layout with Navbar, Sidebar and Content',
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body className="bg-gray-50 min-h-screen">
        <div className="flex flex-col min-h-screen">

          {/* Navbar */}
         <nav className="h-[70px] w-full bg-[#ffffff] flex items-center justify-between px-12 py-2 fixed top-0 left-0 right-0 z-10">
            {/* Sinistra: Logo + Testo */}
            <div className="flex items-center space-x-3">
              <img src="/logo_icon/logo_emp.svg" alt="Logo Empowerely" className="h-8 w-8" />
              <span className="text-[#3d3d3d] font-light" style={{ fontFamily: 'Roboto', fontSize: '35px' }}>
                Empowerely
              </span>
            </div>

            {/* Destra: 2 icone 30x30 + 1 da 50x50 */}
            <div className="flex items-center space-x-4">
              <a href="/link1">
                <img src="/icons/info_icon.svg" alt="Informazioni" className="h-[30px] w-[30px]" />
              </a>
              <a href="/link2">
                <img src="/icons/help_icon.svg" alt="Guida" className="h-[30px] w-[30px]" />
              </a>
              <UserMenu />
            </div>
          </nav>

          {/* Spazio per navbar */}
          <div className="h-[70px]"></div>

          {/* Main layout: sidebar + content */}
          <div className="flex flex-1 min-h-[calc(100vh-70px)]">

            {/* Sidebar */}
          <aside className="w-[20vw] max-w-[300px] bg-[#ffffff] p-[6px] sticky top-[70px] h-[calc(100vh-70px)] flex flex-col items-center justify-between z-10">
            {/* Sidebar - Tasto invio email */}
            <div className="w-full max-w-[225px]">
              <ButtonTest href="/*" alt="Invia il Test" text="Invia il Test" />
            </div>
            {/* Sidebar menu laterale */}
            <div className="w-full max-w-[225px]">
              <ButtonSidebar href="/*" imgSrc="/icons/overview_icon.svg" alt="Overview" text="Overview" />
              <ButtonSidebar href="/*" imgSrc="/icons/managers_icon.svg" alt="Managers" text="Managers" />
              <ButtonSidebar href="/*" imgSrc="/icons/collab_icon.svg" alt="Collab" text="Collab" />
              <ButtonSidebar href="/*" imgSrc="/icons/support_icon.svg" alt="Support" text="Support" />
              <ButtonSidebar href="/*" imgSrc="/icons/result_icon.svg" alt="Result" text="Result" />
              <ButtonSidebar href="/*" imgSrc="/icons/followup_icon.svg" alt="Follow up" text="Follow up" />
            </div>
            {/* Sidebar card button */}
            <div className="w-full max-w-[225px]">
              <ButtonCard
                href="/tuo-link"
                title="Get Expert Tips"
                subtitle="Start Improving Now!"
                arrowSrc="/icons/arrow_right.svg"
                arrowAlt="vai"
                bottomImgSrc="/icons/med_home.svg"
                bottomImgAlt="come stai oggi?"
              />
              {/* Sidebar social button */}
              <div className="mt-1 flex justify-center">
                  <SocialCard
                    socials={[
                      { href: "https://facebook.com", imgSrc: "/icons/facebook.svg", alt: "Facebook" },
                      { href: "https://twitter.com", imgSrc: "/icons/twitter.svg", alt: "Twitter" },
                      { href: "https://instagram.com", imgSrc: "/icons/instagram.svg", alt: "Instagram" },
                    ]}
                  />
                </div>
            </div>
          </aside>

            {/* Content principale */}
            <main className="flex-1 p-6 bg-[#F8F9FA] overflow-auto">
              {children}
            </main>
          
          {/*Footer da valutare*/}
          <footer className="fixed bottom-0 left-0 right-0 bg-[#3d3d3d] text-white text-right p-1 h-[30px]">
            <p className="text-sm leading-[30px]">&copy; 2025 Empowerely. Tutti i diritti riservati.</p>
          </footer>

          </div>
        </div>
      </body>
    </html>
  );
}

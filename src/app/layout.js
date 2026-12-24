import { Epilogue, Nunito_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

const display = Epilogue({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const body = Nunito_Sans({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#F6F9FB' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "try{if(navigator.connection&&navigator.connection.saveData)document.documentElement.classList.add('sw-save')}catch(e){}" }} />
        <a className="sw-skip" href="#main">Skip to the content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

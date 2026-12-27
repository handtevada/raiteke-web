import React from 'react';
import { Archivo } from 'next/font/google';

import Navbar from 'components/navbar';
import Meta from 'components/meta';
import Footer from 'components/footer';

import { pageview } from 'utils/constants/gtag';

import 'styles/globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
});

export default function App({ Component, pageProps, router }) {
  React.useEffect(() => {
    router.events.on('routeChangeComplete', pageview);
    return () => router.events.off('routeChangeComplete', pageview);
  }, [router.events]);

  return (
    <div className={`${archivo.variable} flex min-h-svh flex-col font-sans`}>
      <Meta data={pageProps.meta} />
      <Navbar />
      <main className='grow'>
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}

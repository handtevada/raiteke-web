import React from 'react';
import Head from 'next/head';

const defaultData = {
  title: 'Home',
  keyword: '',
  description: '',
  image: 'https://keerati.xyz/img/bg.jpg',
};

const Meta = ({ data = defaultData }) => {
  const {
    title = '',
    keyword = '',
    description = '',
    image = 'https://keerati.xyz/img/bg.jpg',
  } = data;
  const websiteUrl = 'https://keerati.xyz/';

  return (
    <Head>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta name='keywords' content={keyword} />
      <meta name='description' content={description} />

      {/* Open Graph / Facebook  */}
      <meta property='og:type' content='website' />
      <meta property='og:url' content={`${websiteUrl}`} />
      <meta property='og:title' content={`${title} | Keerati`} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={image} />

      {/* Twitter */}
      <meta property='twitter:card' content='summary_large_image' />
      <meta property='twitter:url' content={`${websiteUrl}`} />
      <meta property='twitter:title' content={`${title} | Keerati`} />
      <meta property='twitter:description' content={description} />
      <meta property='twitter:image' content={image} />

      <meta charSet='utf-8' />
      <link rel='icon' href='/favicon.ico' sizes='32x32' />
      <link rel='icon' href='/icon.svg' type='image/svg+xml' />
      <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
      <title>{`${title.toUpperCase()} | KEERATI`}</title>
    </Head>
  );
};

export default Meta;

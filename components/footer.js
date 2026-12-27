const Footer = () => {
  return (
    <footer className='mx-auto flex w-full max-w-[100rem] flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-8 text-sm text-mute md:px-10'>
      <p suppressHydrationWarning>{`© ${new Date().getFullYear()} Keerati Yuonghirun`}</p>
      <p>Photo by Vincent Guth on Unsplash</p>
    </footer>
  );
};

export default Footer;

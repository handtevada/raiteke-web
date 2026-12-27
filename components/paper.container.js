const Paper = ({ title, desc, children }) => {
  return (
    <div className='mx-auto max-w-[100rem] px-5 pt-32 pb-20 md:px-10 md:pt-44 md:pb-32'>
      <header className='mb-14 md:mb-24'>
        <h1 className='display text-[clamp(3.25rem,11vw,10rem)]'>
          {title}
          <span className='dot' />
        </h1>
        <p className='mt-7 text-lg text-mute md:text-xl'>{desc}</p>
      </header>
      {children}
    </div>
  );
};

export default Paper;

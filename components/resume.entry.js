const ResumeEntry = ({ title, desc, image, date }) => {
  return (
    <li className='grid gap-x-10 gap-y-4 border-t border-ink py-8 md:grid-cols-12 md:py-12'>
      <p className='text-mute md:col-span-3'>{date}</p>
      <div className='md:col-span-7'>
        <h2 className='text-2xl leading-tight font-semibold md:text-3xl'>{title}</h2>
        <p className='mt-4 max-w-[65ch] leading-relaxed'>{desc}</p>
      </div>
      {image && (
        <div className='flex size-24 items-center justify-center bg-white p-3 max-md:order-first md:col-span-2 md:justify-self-end'>
          <img src={image} alt='' loading='lazy' className='max-h-full max-w-full' />
        </div>
      )}
    </li>
  );
};

export default ResumeEntry;

const CardBlog = ({ title, thumbnail, link, content }) => {
  return (
    <a href={link} target='_blank' rel='noreferrer' className='group block'>
      <div className='flex aspect-[2/1] items-center justify-center overflow-hidden bg-white p-8'>
        <img
          src={thumbnail}
          alt=''
          className='max-h-full max-w-full transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none'
        />
      </div>
      <h2 className='display mt-6 text-3xl decoration-sun decoration-4 underline-offset-8 group-hover:underline md:text-4xl'>
        {title}
      </h2>
      <p className='mt-4 max-w-prose'>{content}</p>
    </a>
  );
};

export default CardBlog;

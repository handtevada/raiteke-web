const CardContact = ({ link, title, content, icon }) => {
  const isWeb = link.startsWith('http');

  return (
    <a
      href={link}
      {...(isWeb && { target: '_blank', rel: 'noreferrer' })}
      className='group flex gap-5 border-t border-ink py-7'
    >
      <span aria-hidden='true' className='text-3xl transition-colors group-hover:text-deep'>
        {icon}
      </span>
      <div>
        <h2 className='display text-2xl decoration-sun decoration-3 underline-offset-6 group-hover:underline md:text-3xl'>
          {title}
        </h2>
        <p className='mt-3 max-w-[45ch] text-mute'>{content}</p>
      </div>
    </a>
  );
};

export default CardContact;

const CardProject = ({ title, github, demo, blog, content }) => {
  const links = [
    { name: 'Demo', href: demo },
    { name: 'GitHub', href: github },
    { name: 'Blog post', href: blog },
  ].filter(({ href }) => href);

  return (
    <article className='grid gap-x-10 gap-y-4 border-t border-line py-8 first:border-t-0 first:pt-0 lg:grid-cols-8'>
      <h3 className='display text-3xl md:text-4xl lg:col-span-5'>{title}</h3>
      <div className='lg:col-span-3'>
        <p className='max-w-prose'>{content}</p>
        <ul className='mt-4 flex flex-wrap gap-x-6 gap-y-2'>
          {links.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target='_blank'
                rel='noreferrer'
                aria-label={`${title}: ${name}`}
                className='link inline-block py-1'
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default CardProject;

import Link from 'next/link';

import CardProject from 'components/card.project';
import Section from 'components/section';

import metaDictionary from 'utils/constants/meta';
import events from 'utils/constants/event';
import projects from 'utils/constants/project';
import socialList from 'utils/constants/social';

const [currentJob] = events.slice(-1);

const Home = () => {
  return (
    <>
      <section className='hero'>
        <div className='hero__sun' />
        <img src='/img/bg.jpg' alt='' fetchPriority='high' className='hero__photo' />
        <div className='mx-auto max-w-[100rem] px-5 pt-28 md:px-10 md:pt-36'>
          <h1 className='display text-[13.4vw] md:text-[clamp(2.5rem,11.5vw,11.5rem)]'>
            Keerati
            <br />
            Yuonghirun
          </h1>
          <p className='mt-6 text-lg md:text-2xl'>Software Engineer (Full Stack Developer)</p>
          <ul className='mt-4 -ml-2 flex gap-1'>
            {socialList.map((social) => (
              <li key={social.link}>
                <a
                  href={social.link}
                  aria-label={social.alt}
                  className='block p-2 text-3xl transition-colors hover:text-deep'
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className='mx-auto max-w-[100rem] px-5 pt-16 pb-12 md:px-10 md:pt-28'>
        <Section title='Latest'>
          <p className='text-2xl leading-snug font-semibold md:text-3xl'>{currentJob.title}</p>
          <p className='mt-2 text-mute'>{currentJob.date}</p>
          <Link href='/resume' className='link mt-5 inline-block py-1'>
            Full resume
          </Link>
        </Section>
        <Section title='Projects'>
          {projects.map((project) => (
            <CardProject key={project.title} {...project} />
          ))}
        </Section>
      </div>
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.home,
    },
  };
}

export default Home;

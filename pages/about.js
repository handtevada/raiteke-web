import Paper from 'components/paper.container';
import Section from 'components/section';

import metaDictionary from 'utils/constants/meta';
import profileAttributes from 'utils/constants/profileAttributes';
import skills from 'utils/constants/skill';
import interests from 'utils/constants/interest';

const About = () => {
  return (
    <Paper title='About' desc='Learn more about me.'>
      <Section title='A Software Engineer'>
        <div className='max-w-[65ch] space-y-6 text-lg leading-relaxed md:text-xl md:leading-relaxed'>
          <p>
            I started as a developer since 2013. After graduating in computer engineering at
            Naresuan University, Pitsanulok, Thailand. The coolness of programming is logical
            thinking similar to playing games. Finding answers to solve complex problems. In the
            world of programming You can learn new languages. Without having to communicate with
            real people.
          </p>
          <p>
            I love to read and write blogs and diaries. I speak most Thai, I give 7.5 for my
            English. During college, I used to study Japanese. I played tennis a long time ago.
            Right now I'm interested in investing in stocks. I do not travel often. Most will enjoy
            watching Netflix. My favorite movie are About Time and Secret Life of Walter Mitty.
          </p>
        </div>
        <dl className='mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2'>
          {profileAttributes.map((attribute) => (
            <div key={attribute.title}>
              <dt className='text-mute'>{attribute.title}</dt>
              <dd className='mt-1 text-lg font-semibold'>{attribute.desc}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title='Programming skills'>
        <ul className='text-xl font-semibold md:text-2xl'>
          {skills.map((skill) => (
            <li key={skill} className='border-t border-line py-4 first:border-t-0 first:pt-0'>
              {skill}
            </li>
          ))}
        </ul>
      </Section>

      <Section title='Interests'>
        <ul className='grid gap-6 sm:grid-cols-2'>
          {interests.map((interest) => (
            <li key={interest.title} className='flex items-center gap-4 text-lg font-semibold'>
              <span aria-hidden='true' className='text-3xl text-deep'>
                {interest.icon}
              </span>
              {interest.title}
            </li>
          ))}
        </ul>
      </Section>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.about,
    },
  };
}

export default About;

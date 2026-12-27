import Paper from 'components/paper.container';
import ResumeEntry from 'components/resume.entry';

import metaDictionary from 'utils/constants/meta';
import events from 'utils/constants/event';

const newestFirst = [...events].reverse();

const Resume = () => {
  return (
    <Paper title='Resume' desc='My experience, newest first.'>
      <ol>
        {newestFirst.map((event) => (
          <ResumeEntry key={event.title} {...event} />
        ))}
      </ol>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.resume,
    },
  };
}

export default Resume;

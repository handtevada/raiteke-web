import Paper from 'components/paper.container';
import CardProject from 'components/card.project';

import metaDictionary from 'utils/constants/meta';
import projects from 'utils/constants/project';

const Projects = () => {
  return (
    <Paper title='Projects' desc='Amazing things, A little bit useful.'>
      <div className='border-t border-ink pt-10'>
        {projects.map((project) => (
          <CardProject key={project.title} {...project} />
        ))}
      </div>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.project,
    },
  };
}

export default Projects;

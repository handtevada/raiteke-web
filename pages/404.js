import Link from 'next/link';

import Paper from 'components/paper.container';

import metaDictionary from 'utils/constants/meta';

const NotFound = () => {
  return (
    <Paper title='404' desc='This page could not be found.'>
      <Link href='/' className='link'>
        Back to home
      </Link>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.notfound,
    },
  };
}

export default NotFound;

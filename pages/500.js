import Link from 'next/link';

import Paper from 'components/paper.container';

import metaDictionary from 'utils/constants/meta';

const ServerError = () => {
  return (
    <Paper title='500' desc='Server error occurred.'>
      <Link href='/' className='link'>
        Back to home
      </Link>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.error,
    },
  };
}

export default ServerError;

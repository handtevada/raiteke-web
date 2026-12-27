import Paper from 'components/paper.container';
import CardBlog from 'components/card.blog';

import metaDictionary from 'utils/constants/meta';
import blogs from 'utils/constants/blog';

const Blogs = () => {
  return (
    <Paper title='Blogs' desc='My writing channel.'>
      <div className='grid gap-x-10 gap-y-16 md:grid-cols-2'>
        {blogs.map((blog) => (
          <CardBlog key={blog.title} {...blog} />
        ))}
      </div>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.blog,
    },
  };
}

export default Blogs;

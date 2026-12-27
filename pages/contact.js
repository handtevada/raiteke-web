import Paper from 'components/paper.container';
import CardContact from 'components/card.contact';

import metaDictionary from 'utils/constants/meta';
import contact from 'utils/constants/contact';

const Contact = () => {
  return (
    <Paper title='Contact' desc='Find me if you can.'>
      <div className='grid gap-x-10 md:grid-cols-2'>
        {contact.map((item) => (
          <CardContact key={item.title} {...item} />
        ))}
      </div>
    </Paper>
  );
};

export async function getStaticProps() {
  return {
    props: {
      meta: metaDictionary.contact,
    },
  };
}

export default Contact;

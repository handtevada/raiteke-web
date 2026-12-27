// Heading in the left column, content in the right.
const Section = ({ title, children }) => {
  return (
    <section className='grid gap-x-10 gap-y-6 border-t border-ink py-8 md:grid-cols-12 md:py-12'>
      <h2 className='text-xl font-semibold md:col-span-4'>{title}</h2>
      <div className='md:col-span-8'>{children}</div>
    </section>
  );
};

export default Section;

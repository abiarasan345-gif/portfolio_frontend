import Reveal from './Reveal';

const Section = ({ title, children }) => (
  <Reveal className="wrap py-12">
    <h2 className="mb-6 text-3xl">{title}</h2>
    {children}
  </Reveal>
);
export default Section;

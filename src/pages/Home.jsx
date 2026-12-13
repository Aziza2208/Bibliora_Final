import Hero from '../components/Hero.jsx';
import ReadingBenefits from '../components/ReadingBenefits.jsx';
import Ornament from '../components/Ornament.jsx';
import Catalog from '../components/Catalog.jsx';

// Home shows the first ten books; the shelf, search or "Show all" reveal the rest.
const HOME_LIMIT = 10;

export default function Home() {
  return (
    <>
      <Hero />
      <ReadingBenefits />
      <Ornament />
      <Catalog showPromotion limit={HOME_LIMIT} />
    </>
  );
}

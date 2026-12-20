import AboutHero from './AboutHero';
import AboutJourney from './AboutJourney';
import AboutSkills from './AboutSkills';
import AboutExperience from './AboutExperience';

const AboutPage = ({ onOpenContact }) => {
  return (
    <div className="bg-black text-white">
      <AboutHero />
      <AboutJourney />
      <AboutSkills />
      <AboutExperience onOpenContact={onOpenContact} />
    </div>
  );
};

export default AboutPage;

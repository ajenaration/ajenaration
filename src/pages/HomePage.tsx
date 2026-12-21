import React from 'react';
import Hero from '../components/Hero';
import ContentSwitcher from '../components/ContentSwitcher';
import SponsorshipBanner from '../components/SponsorshipBanner';
import ContactCTA from '../components/ContactCTA';
import { Project, BlogPost } from '../types';
import { useNavigation } from '../hooks/useNavigation';
import { ArrowUpRight } from 'lucide-react';

interface HomePageProps {
  onOpenAboutModal: () => void;
  onOpenProjectDetail: (project: Project) => void;
  onOpenBlogDetail: (post: BlogPost) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onOpenAboutModal, onOpenProjectDetail, onOpenBlogDetail }) => {
  const { navigateTo } = useNavigation();

  return (
    <>
      <Hero onOpenAboutModal={onOpenAboutModal} />
      <SponsorshipBanner />
      <ContentSwitcher onOpenProjectDetail={onOpenProjectDetail} onOpenBlogDetail={onOpenBlogDetail} />
      <section className="home-resource">
        <div className="home-resource__inner">
          <div>
            <p className="editorial-eyebrow">Free resource</p>
            <h2>A practical brief for your next technical story.</h2>
            <p>Plan a tutorial, video, or product walkthrough with an open, no-signup template.</p>
          </div>
          <button type="button" onClick={() => navigateTo('resources')} className="editorial-button editorial-button--text">
            Explore the template <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>
      <ContactCTA />
    </>
  );
};

export default HomePage;
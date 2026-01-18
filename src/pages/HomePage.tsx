import React from 'react';
import Hero from '../components/Hero';
import ContentSwitcher from '../components/ContentSwitcher';
import SponsorshipBanner from '../components/SponsorshipBanner';
import ContactCTA from '../components/ContactCTA';
import { Project, BlogPost } from '../types';

interface HomePageProps {
  onOpenAboutModal: () => void;
  onOpenProjectDetail: (project: Project) => void;
  onOpenBlogDetail: (post: BlogPost) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onOpenAboutModal, onOpenProjectDetail, onOpenBlogDetail }) => (
  <>
    <Hero onOpenAboutModal={onOpenAboutModal} />
    <SponsorshipBanner />
    <ContentSwitcher onOpenProjectDetail={onOpenProjectDetail} onOpenBlogDetail={onOpenBlogDetail} />
    <ContactCTA />
  </>
);

export default HomePage;
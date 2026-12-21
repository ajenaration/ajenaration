import React from 'react';
import { ArrowDownToLine, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useNavigation } from '../hooks/useNavigation';
import { inquiryEmailDrafts } from '../data/emailDrafts';

const resourceSections = [
  'Who the story is for and what they should take away',
  'The real problem, workflow, or question behind it',
  'A clear outline for the explanation and demo',
  'Technical checks, caveats, and sponsorship disclosure',
  'A useful next step and a way to learn what resonated'
];

const ResourcesPage: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <main className="resources-page">
      <section className="resources-page__hero">
        <div className="resources-page__hero-inner">
          <div className="resources-page__topline">
            <p className="editorial-eyebrow">Resources</p>
            <button type="button" onClick={() => navigateTo('home')} className="editorial-back-link">
              <ArrowLeft size={16} aria-hidden="true" /> Back home
            </button>
          </div>
          <h1>Make technical ideas easier to share.</h1>
          <p>
            Practical tools for planning clear tutorials, thoughtful product stories, and useful developer education.
          </p>
        </div>
      </section>

      <section className="resources-page__collection" aria-labelledby="technical-story-brief-title">
        <article className="resources-page__resource">
          <div className="resources-page__resource-copy">
            <p className="editorial-eyebrow">Free template · No signup</p>
            <h2 id="technical-story-brief-title">Technical story brief</h2>
            <p>
              A reusable planning sheet for turning an engineering idea, tool, or workflow into a clear story people can follow.
            </p>
            <a href="/resources/technical-story-brief.md" download className="editorial-button editorial-button--primary">
              <ArrowDownToLine size={17} aria-hidden="true" /> Download the template
            </a>
            <span className="resources-page__file-note">Markdown file. Open it in any text editor or copy it into your notes app.</span>
          </div>

          <div className="resources-page__preview">
            <p className="resources-page__preview-label">Inside the brief</p>
            <ol>
              {resourceSections.map((section, index) => (
                <li key={section}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section}
                </li>
              ))}
            </ol>
          </div>
        </article>
        <p className="resources-page__note">
          Use it for your own work, adapt it to your voice, and keep the claims grounded in what you can show.
        </p>
      </section>

      <section className="resources-page__contact">
        <p className="editorial-eyebrow">Have a story in mind?</p>
        <h2>Let’s make it useful to the people you want to reach.</h2>
        <a href={inquiryEmailDrafts.technicalStory} className="editorial-button editorial-button--text">
          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
};

export default ResourcesPage;

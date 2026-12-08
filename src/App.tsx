import { useEffect, useState } from 'react';
import {
  education,
  experience,
  navLinks,
  profile,
  selectedWork,
  skills,
} from './constants';
import './index.css';

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div>
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className='nav-inner'>
          <a className='brand' href='#top' onClick={() => setMenuOpen(false)}>
            {profile.shortName}
          </a>

          <button
            className={`menu-toggle${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className='nav-cta'
                href={profile.resume}
                target='_blank'
                rel='noreferrer'
                onClick={() => setMenuOpen(false)}
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main>
        <section className='site hero' id='top'>
          <p className='eyebrow'>Bangalore</p>
          <h1 className='hero-name'>{profile.name}</h1>
          <p className='hero-role'>{profile.title}</p>
          <p className='hero-copy'>{profile.tagline}</p>
          <div className='hero-actions'>
            <a className='btn btn-primary' href='#contact'>
              Get in touch
            </a>
            <a
              className='btn btn-ghost'
              href={profile.resume}
              target='_blank'
              rel='noreferrer'
            >
              Download CV
            </a>
          </div>
          <div className='hero-meta'>
            <span>
              <i className='dot' aria-hidden='true' />
              Currently at FaeBikes
            </span>
            <span>Python · Cloud · APIs</span>
          </div>
        </section>

        <section className='site section' id='about'>
          <div className='section-head reveal'>
            <p className='section-kicker'>About</p>
            <h2 className='section-title'>A bit about me</h2>
          </div>
          <div className='about-grid reveal'>
            <p className='about-copy'>{profile.about}</p>
            <aside className='about-aside'>
              {education.map((item) => (
                <div className='aside-card' key={item.school}>
                  <h3>{item.degree}</h3>
                  <p>
                    {item.school}
                    <br />
                    {item.place} · {item.period}
                  </p>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className='site section' id='experience'>
          <div className='section-head reveal'>
            <p className='section-kicker'>Experience</p>
            <h2 className='section-title'>Where I worked</h2>
          </div>
          <div className='timeline'>
            {experience.map((job) => (
              <article className='job reveal' key={`${job.company}-${job.period}`}>
                <p className='job-period'>{job.period}</p>
                <div className='job-main'>
                  <h3>{job.company}</h3>
                  <p className='job-role'>{job.role}</p>
                  <p className='job-location'>{job.location}</p>
                  <ul className='job-points'>
                    {job.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className='site section' id='work'>
          <div className='section-head reveal'>
            <p className='section-kicker'>Selected work</p>
            <h2 className='section-title'>Things I’ve built</h2>
          </div>
          <div className='work-list'>
            {selectedWork.map((item) => (
              <article className='work-item reveal' key={item.title}>
                <div>
                  <p className='work-context'>{item.context}</p>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className='tags'>
                    {item.tags.map((tag) => (
                      <span className='tag' key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className='site section' id='skills'>
          <div className='section-head reveal'>
            <p className='section-kicker'>Skills</p>
            <h2 className='section-title'>Toolkit</h2>
          </div>
          <div className='skills-grid reveal'>
            {Object.entries(skills).map(([group, items]) => (
              <div className='skill-group' key={group}>
                <h3>{group}</h3>
                <ul>
                  {items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className='site section' id='contact'>
          <div className='contact reveal'>
            <div>
              <p className='section-kicker'>Contact</p>
              <h2 className='contact-title'>Want to talk? Reach out.</h2>
            </div>
            <div className='contact-actions'>
              <a className='btn btn-primary' href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a
                className='contact-link'
                href={profile.linkedin}
                target='_blank'
                rel='noreferrer'
              >
                LinkedIn
              </a>
              <a
                className='contact-link'
                href={profile.github}
                target='_blank'
                rel='noreferrer'
              >
                GitHub
              </a>
              <a className='contact-link' href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                {profile.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className='site footer'>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Lead Backend Engineer · Bangalore</p>
      </footer>
    </div>
  );
};

export default App;

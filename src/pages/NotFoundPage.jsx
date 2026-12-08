import React from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import { navigate } from '../utils/router';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <div className="vlegal-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
        <section className={styles.heroBand} aria-labelledby="vlegal-404-heading">
          <div className={`vlegal-container ${styles.inner}`}>
            <span className={styles.eyebrow}>404 · PAGE NOT FOUND</span>
            <h1 id="vlegal-404-heading" className={styles.title}>
              The requested page could not be located.
            </h1>
            <p className={styles.copy}>
              Explore our homepage, UAE legal expertise directory, published impact outcomes, or founder profile below.
            </p>

            <div className={styles.actions}>
              <Button
                variant="primary"
                href="/"
                onClick={(e) => navigate('/', e)}
                icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
              >
                Return to Home
              </Button>
              <Button
                variant="editorialLink"
                href="/expertise"
                onClick={(e) => navigate('/expertise', e)}
              >
                Explore Our Expertise
              </Button>
              <Button
                variant="editorialLink"
                href="/about-vlegal/vishal-tinani"
                onClick={(e) => navigate('/about-vlegal/vishal-tinani', e)}
              >
                Vishal Tinani Profile
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

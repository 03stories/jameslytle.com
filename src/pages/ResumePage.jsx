import { useEffect, useState } from 'react';
import { sha256 } from 'js-sha256';
import MaterialIcon from '../components/MaterialIcon';
import './ResumePage.css';

const unlockStorageKey = 'portfolio-resume-unlock';

export default function ResumePage() {
  const [paper, setPaper] = useState('letter');
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  useEffect(() => {
    try {
      setUnlocked(Boolean(__RESUME_PASSWORD_HASH__) && localStorage.getItem(unlockStorageKey) === __RESUME_PASSWORD_HASH__);
    } catch {}
  }, []);
  function lock() {
    try { localStorage.removeItem(unlockStorageKey); } catch {}
    setUnlocked(false);
    setError('');
  }
  async function unlock(event) {
    event.preventDefault();
    setChecking(true);
    setError('');
    try {
      const hash = sha256(password);
      if (__RESUME_PASSWORD_HASH__ && hash === __RESUME_PASSWORD_HASH__) {
        try { localStorage.setItem(unlockStorageKey, hash); } catch {}
        setUnlocked(true);
        setPassword('');
      } else {
        setError('That password didn’t match. Try again.');
      }
    } catch {
      setError('Unable to unlock the resume. Please try again.');
    } finally {
      setChecking(false);
    }
  }
  if (!unlocked) return (
    <section className="resume-gate" aria-labelledby="resume-gate-heading">
      <h2 id="resume-gate-heading">Resume studio</h2>
      <p>Enter the password to view and print the working resume.</p>
      <form onSubmit={unlock}>
        <label htmlFor="resume-password">Password</label>
        <input id="resume-password" type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required aria-describedby={error ? 'resume-password-error' : undefined} aria-invalid={Boolean(error)} />
        <button className="home-primary-action" disabled={checking || !password}>{checking ? 'Checking…' : 'Unlock resume'}</button>
        <p id="resume-password-error" role="status">{error}</p>
      </form>
    </section>
  );
  return (
    <section className={`resume-workspace resume-paper-${paper}`} aria-label="Resume">
      <div className="resume-toolbar">
        <div><strong>Resume studio</strong><p>Print at 100% scale, with browser headers and footers off. Choose Save as PDF.</p></div>
        <div className="resume-toolbar-actions">
          <label>Paper<select value={paper} onChange={event => setPaper(event.target.value)}><option value="letter">US Letter</option><option value="a4">A4</option></select></label>
          <button className="home-primary-action" onClick={() => window.print()}><MaterialIcon name="description" />Print / Save PDF</button>
          <a className="portfolio-text-link" href={`${import.meta.env.BASE_URL}resume.pdf`}>Current PDF</a>
          <button className="portfolio-text-link resume-lock" onClick={lock}>Lock</button>
        </div>
      </div>
      <article className="resume-document" aria-labelledby="resume-name">
        <header className="resume-document-header">
          <h2 id="resume-name">James Lytle</h2>
          <p className="resume-positioning">Design Engineer &amp; Product Design Leader</p>
          <div className="resume-contact"><a href="https://jameslytle.com">https://jameslytle.com</a><a href="mailto:jameslytle@hey.com">jameslytle@hey.com</a><a href="https://www.linkedin.com/in/jameslytle/">https://www.linkedin.com/in/jameslytle/</a><a href="https://github.com/03stories">https://github.com/03stories</a></div>
          <p className="resume-summary">I design and build B2B software that simplifies complex, multi-step workflows. I lead product design from discovery through frontend implementation, with experience in design systems, data visualization, and AI-enabled workflows.</p>
        </header>
        <section className="resume-section" aria-labelledby="resume-experience">
          <h3 id="resume-experience">Experience</h3>
          <div className="resume-job">
            <div className="resume-job-heading"><h4>Juice Analytics</h4><span>August 2009–Present</span></div>
            <p className="resume-role">Design Engineer &amp; Product Lead · Current role</p>
            <ul>
              <li>Led Forward, a customer-impact storytelling product, from concept to its first paid production release.</li>
              <li>Built Forward’s frontend and generation pipeline. Partnered with engineering on backend and QA.</li>
              <li>Delivered 9,772 personalized narratives in the first production release. Among 1,448 opened narratives, 60% reached the end; 83% of finishers asked to receive the experience again.</li>
              <li>Built a Claude Skill with MCP so teammates can create, revise, and share Forward narratives without a code deployment. It sees weekly team use and improved through recurring user feedback.</li>
              <li>Led Juicebox’s visual authoring workflows and design system. Redesigned report filtering around shared components while preserving existing reports, prototyped interaction states in Figma, and shipped frontend improvements.</li>
            </ul>
            <p className="resume-role">Earlier roles · Senior Product Designer / Product Designer / UI Design Lead</p>
            <ul>
              <li>Led UX research from discovery through feature definition; hired, mentored, and managed design staff.</li>
              <li>Led design for Slice and client reporting applications, including data visualization and prototyping.</li>
              <li>Designed and facilitated data storytelling workshops for audiences of 10–150 participants.</li>
            </ul>
          </div>
          <div className="resume-job">
            <div className="resume-job-heading"><h4>Finestra Art App</h4><span>2012–2015</span></div>
            <p className="resume-role">Co-founder &amp; Product Designer</p>
            <p>Co-founded a local art marketplace. Led UX and UI design, built the marketing website, and implemented web frontend work for the Preview experience, partnering with my co-founder on native iOS engineering.</p>
          </div>
          <div className="resume-job">
            <div className="resume-job-heading"><h4>Freelance</h4><span>2005–2010</span></div>
            <p>Brand and print design, web design and development, video production, and motion graphics.</p>
          </div>
        </section>
        <section className="resume-section" aria-labelledby="resume-capabilities"><h3 id="resume-capabilities">Capabilities</h3><p>Product strategy · Workflow design · Design systems · Design leadership &amp; mentoring · Interaction design · UX research · Data visualization &amp; storytelling · Frontend development · AI design &amp; development · Rapid prototyping</p><p className="resume-tools">React · JavaScript · HTML &amp; CSS · Tailwind · Figma · GitHub · Claude · Model Context Protocol (MCP)</p></section>
        <section className="resume-section" aria-labelledby="resume-community"><h3 id="resume-community">Community &amp; education</h3><p><strong>OpenIDEO Atlanta Chapter · 2015–2020</strong> — Organized community design workshops and facilitated a one-day design jam with 75 participants.</p><p><strong>Georgia Institute of Technology · 2005</strong> — B.S. in Industrial and Product Design.</p></section>
        <div className="resume-contact">
          <a href="https://jameslytle.com/projects/forward/">https://jameslytle.com/projects/forward/</a>
          <a href="https://jameslytle.com/projects/juicebox/">https://jameslytle.com/projects/juicebox/</a>
          <a href="https://jameslytle.com/projects/forward-narrative-skill/">https://jameslytle.com/projects/forward-narrative-skill/</a>
        </div>
      </article>
      <style>{`@page { size: ${paper === 'a4' ? 'A4' : 'letter'}; margin: 12mm; }`}</style>
    </section>
  );
}

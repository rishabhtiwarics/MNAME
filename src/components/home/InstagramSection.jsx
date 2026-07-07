import React, { useEffect, useRef } from 'react';

export default function InstagramSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cols = sectionRef.current.querySelectorAll('.tb-col');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Array.from(cols).indexOf(entry.target);
          setTimeout(() => entry.target.classList.add('tb-in'), idx * 60);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    cols.forEach(c => io.observe(c));

    return () => {
      io.disconnect();
    };
  }, []);

  const IgIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" />
    </svg>
  );

  return (
    <section className="tb-section" ref={sectionRef}>
      <div className="tb-wrap">
        <div className="tb-row" id="tbRow">
          <div className="tb-col">
            <div className="tb-card"><img src="/insta1.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
            <div className="tb-card"><img src="/insta2.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta3.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
            <div className="tb-card"><img src="/insta4.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta5.png" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta6.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta7.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta1.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta2.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta3.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
            <div className="tb-card"><img src="/insta4.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
          <div className="tb-col">
            <div className="tb-card"><img src="/insta5.png" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
            <div className="tb-card"><img src="/insta6.jfif" alt="Customer" /><div className="tb-card__overlay"><IgIcon /></div></div>
          </div>
        </div>

        <div className="tb-copy">
          <div className="tb-badge">
            <span>CURATED FOR YOU</span>
          </div>
          <h2>Loved on Instagram</h2>
          <p>Real moments from real people wearing our scents. Tag <strong>@perfumestore</strong> to be featured here.</p>
          <a href="#" className="tb-follow">
            <span>Follow @perfumestore</span>
            <div className="tb-follow-icon">
              <IgIcon />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

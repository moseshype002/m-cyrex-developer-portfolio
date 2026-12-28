const companiesTop = [
  { name: 'Paystack', slug: 'paystack', color: '00C3F7' },
  { name: 'Flutterwave', slug: 'flutterwave', color: 'F5A623' },
  { name: 'Zillow', slug: 'zillow', color: '006AFF' },
  { name: 'Airbnb', slug: 'airbnb', color: 'FF5A5F' },
  { name: 'Uber', slug: 'uber', color: 'FFFFFF' },
  { name: 'DHL', slug: 'dhl', color: 'FFCC00' },
  { name: 'Shopify', slug: 'shopify', color: '7AB55C' },
  { name: 'Amazon', slug: 'amazon', color: 'FF9900' },
];

const companiesBottom = [
  { name: 'Netflix', slug: 'netflix', color: 'E50914' },
  { name: 'Spotify', slug: 'spotify', color: '1DB954' },
  { name: 'GE HealthCare', slug: 'gehealthcare', color: '00AEEF' },
  { name: 'Siemens', slug: 'siemens', color: '009999' },
  { name: 'Marriott', slug: 'marriott', color: 'A50034' },
  { name: 'FedEx', slug: 'fedex', color: '4D148C' },
  { name: 'Visa', slug: 'visa', color: '1A1F71' },
];

function Brand({ company }) {
  return (
    <div className="industry-brand">
      <img
        src={`https://cdn.simpleicons.org/${company.slug}/${company.color}`}
        alt=""
        className="industry-logo"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span>{company.name}</span>
    </div>
  );
}

function MarqueeRow({ companies, reverse = false }) {
  return (
    <div className="industry-marquee">
      <div
        className={`industry-track ${
          reverse ? 'industry-track-reverse' : ''
        }`}
      >
        {[...companies, ...companies].map((company, index) => (
          <Brand key={`${company.name}-${index}`} company={company} />
        ))}
      </div>
    </div>
  );
}

export default function IndustryMarquee() {
  return (
    <section id="industries" className="industry-section">
      <div className="industry-container">
        <div className="industry-heading">
          <span className="industry-eyebrow">
            POSSIBILITIES ACROSS INDUSTRIES
          </span>

          <h2>Industries I Can Build For</h2>

          <p>
            Exploring digital possibilities across the industries
            shaping how people live, work and do business.
          </p>
        </div>

        <div className="industry-rows">
          <MarqueeRow companies={companiesTop} />
          <MarqueeRow companies={companiesBottom} reverse />
        </div>

        <p className="industry-note">
          Examples of established brands and industries that inspire
          the digital solutions I build. Not a client or partner list.
        </p>
      </div>

      <style>{`
        .industry-section {
          padding: 90px 0;
          overflow: hidden;
          background: transparent;
        }

        .industry-container {
          width: min(1200px, 92%);
          margin: 0 auto;
        }

        .industry-heading {
          text-align: center;
          max-width: 680px;
          margin: 0 auto 45px;
        }

        .industry-eyebrow {
          color: #38bdf8;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .industry-heading h2 {
          color: #fff;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 750;
          margin: 14px 0;
        }

        .industry-heading p {
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.8;
        }

        .industry-rows {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .industry-marquee {
          width: 100%;
          overflow: hidden;
          padding: 5px 0;
          mask-image: linear-gradient(
            to right,
            transparent,
            black 8%,
            black 92%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 8%,
            black 92%,
            transparent
          );
        }

        .industry-track {
          display: flex;
          width: max-content;
          animation: industry-move-left 38s linear infinite;
        }

        .industry-track-reverse {
          animation-name: industry-move-right;
          animation-duration: 42s;
        }

        .industry-rows:hover .industry-track {
          animation-play-state: paused;
        }

        .industry-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-width: 185px;
          margin-right: 16px;
          padding: 18px 23px;
          border: 1px solid rgba(148, 163, 184, 0.13);
          border-radius: 14px;
          background: rgba(15, 23, 42, 0.65);
          color: #e2e8f0;
          font-size: 15px;
          font-weight: 650;
          white-space: nowrap;
          transition: border-color 0.3s, background 0.3s;
        }

        .industry-brand:hover {
          border-color: rgba(56, 189, 248, 0.55);
          background: rgba(30, 58, 90, 0.65);
        }

        .industry-logo {
          width: 27px;
          height: 27px;
          object-fit: contain;
        }

        .industry-note {
          margin-top: 28px;
          text-align: center;
          color: #64748b;
          font-size: 12px;
          line-height: 1.7;
        }

        @keyframes industry-move-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes industry-move-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 640px) {
          .industry-section {
            padding: 65px 0;
          }

          .industry-brand {
            min-width: 155px;
            padding: 15px 17px;
            font-size: 13px;
          }

          .industry-logo {
            width: 23px;
            height: 23px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .industry-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
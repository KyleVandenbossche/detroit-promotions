
import React from "react";

import kyrstynHeadshot from "../photos/kyrstyn-headshot.jpg";
import kikiHeadshot from "../photos/kiki-headshot.jpg";
import kyleHeadshot from "../photos/kyle-headshot.jpg";
import yasmineHeadshot from "../photos/yasmine-headshot.jpg";
import kaylaHeadshot from "../photos/kayla-headshot.png";

const teamMembers = [
  {
    name: "Kyrstyn Dean",
    title: "Owner, Creative Director",
    img: kyrstynHeadshot,
  },
  {
    name: "Kiki Pape",
    title: "Brand Voice Strategist, Account Manager",
    img: kikiHeadshot,
  },
  {
    name: "Kyle Vandenbossche",
    title: "Software/Data Management",
    img: kyleHeadshot,
  },
  {
    name: "Yasmine El-Aroud",
    title: "Accounting & Billing Coordinator",
    img: yasmineHeadshot,
  },
  {
    name: "Kayla Kornelson",
    title: "Digital and Physical Asset Strategist",
    img: kaylaHeadshot,
  },
];

export default function MeetTheTeam() {
  return (
    <>
      <section className="dp-team-section">

        {/* PAGE HEADER */}
        <div className="dp-team-header">
          <h1>Meet the Team</h1>
          <p>The people who make it happen</p>
        </div>

        {/* TEAM MEMBERS */}
        <div className="dp-team-grid">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="dp-team-member"
            >
              <div className="dp-team-photo">
                <img
                  src={member.img}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="dp-team-info">
                <h2>{member.name}</h2>
                <p>{member.title}</p>
              </div>
            </article>
          ))}
        </div>

      </section>

      <style>{`
        /* MAIN SECTION */

        .dp-team-section {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 48px 96px 80px;
          box-sizing: border-box;
        }

        /* PAGE HEADER */

        .dp-team-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .dp-team-header h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 750;
          line-height: 1.2;
          color: #111;
          margin: 0 0 10px;
        }

        .dp-team-header p {
          font-size: 1.1rem;
          color: #666;
          margin: 0;
        }

        .dp-team-header::after {
          content: "";
          display: block;
          width: 55px;
          height: 3px;
          background: #9181CC;
          margin: 22px auto 0;
          border-radius: 2px;
        }

        /* TEAM LAYOUT */

        .dp-team-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: flex-start;
          gap: 36px 24px;
        }

        .dp-team-member {
          flex: 0 0 calc((100% - 96px) / 5);
          max-width: 250px;
          min-width: 0;
          text-align: center;
          box-sizing: border-box;
        }

        /* HEADSHOTS */

        .dp-team-photo {
          width: 100%;
          aspect-ratio: 4 / 5;
          border-radius: 12px;
          overflow: hidden;
          background-color: #f5f5f5;
        }

        .dp-team-photo img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
          transition: transform 0.3s ease;
        }

        .dp-team-member:hover img {
          transform: scale(1.035);
        }

        /* NAME AND TITLE */

        .dp-team-info {
          padding: 18px 4px 0;
        }

        .dp-team-info h2 {
          font-size: clamp(1rem, 1.5vw, 1.2rem);
          line-height: 1.35;
          font-weight: 700;
          color: #111;
          margin: 0 0 6px;
          overflow-wrap: break-word;
        }

        .dp-team-info p {
          font-size: 0.93rem;
          line-height: 1.6;
          font-weight: 500;
          color: #777;
          margin: 0;
        }

        /* SMALL DESKTOP / TABLET */

        @media (max-width: 1199px) {
          .dp-team-member {
            flex: 0 0 calc((100% - 48px) / 3);
          }
        }

        @media (max-width: 1000px) {
          .dp-team-section {
            padding: 36px 90px 60px;
          }
        }

        /* SMALL TABLETS */

        @media (max-width: 849px) {
          .dp-team-member {
            flex: 0 0 calc((100% - 24px) / 2);
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .dp-team-section {
            padding: 30px 20px 50px 85px;
          }

          .dp-team-header {
            margin-bottom: 30px;
          }

          .dp-team-header p {
            font-size: 1rem;
          }

          .dp-team-grid {
            gap: 30px 18px;
          }

          .dp-team-member {
            flex: 0 0 calc((100% - 18px) / 2);
          }

          .dp-team-info {
            padding-top: 12px;
          }

          .dp-team-info h2 {
            font-size: 1rem;
          }

          .dp-team-info p {
            font-size: 0.85rem;
          }
        }

        /* SMALL PHONES */

        @media (max-width: 480px) {
          .dp-team-member {
            flex: 0 0 100%;
            max-width: 260px;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .dp-team-photo img {
            transition: none;
          }

          .dp-team-member:hover img {
            transform: none;
          }
        }
      `}</style>
    </>
  );
}

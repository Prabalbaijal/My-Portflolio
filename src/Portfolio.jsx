import React from 'react';
import { motion } from 'framer-motion';
import './Postfolio.css';

const projects = [
  {
    title: 'Coding Battle',
    description: `Real-time web application where users engage in 1v1 coding battles by solving DSA problems with live code evaluation.`,
    details: [
      'In-browser code editor with autocomplete, syntax highlighting, and multi-language support providing an IDE-like experience.',
      'Integrated Judge0 API for secure, sandboxed code execution supporting 4+ languages with custom logic for TLE and runtime errors.',
      'Implemented real-time synchronization of problem delivery, code submission, and scoring between competitors using Socket.IO.',
      'Used Redis for username-socket mapping to ensure persistent reconnections and contest timer synchronization using Redis key expiry.',
      'Added social features like friend requests, friend list, and 1v1 contests among friends.',
      'Gamified experience with coins, levels, and ranking system displaying top 50 users.',
      'Integrated contest timer synced with backend using Redis key expiry.',
      'Enabled users to reconnect seamlessly after refresh or logout (persistent contest state).',
      'Used Redux Persist to store socket and user data locally for reconnection logic.',
      'Implemented friend system and real-time leaderboard updates with MongoDB aggregation.',
      'Deployed on free-tier hosting — initial cold start possible during first visit.',
    ],
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.IO',
      'Redux',
      'Redis',
      'Tailwind CSS',
      'Judge0 API',
      'JWT',
    ],
    credentials: [
      { username: 'guest1', password: 'guest@123' },
      { username: 'guest2', password: 'guest@123' },
    ],
    github: 'https://github.com/Prabalbaijal/Code_Battle',
    live: 'https://code-battle-wheat.vercel.app/',
  },
  {
    title: 'BeTheFix',
    description: `Civic engagement platform enabling citizens to report, resolve, and track local issues using geolocation and AI-generated captions.`,
    details: [
      'Integrated Haversine formula-based radius filter restricting upvotes to users within 1km to prevent vote spamming.',
      'Implemented a gamified system with bronze, silver, and gold badges for top contributors based on activity.',
      'Built a location-based leaderboard to encourage community participation.',
      'Designed an admin dashboard for municipal corporations to forward issues to respective departments (3 departments supported).',
      'Integrated Gemini API for AI-generated captions to auto-describe uploaded images.',
    ],
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'JWT',
      'Cloudinary',
      'OpenStreetMap',
      'Gemini API',
    ],
    github: 'https://github.com/aryan1856/BeTheFix',
    live: 'https://be-the-fix.vercel.app/',
  },
];

const Portfolio = () => {
  return (
    <div className="portfolio">
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="portfolio-title no-margin"
      >
        My Projects 💻
      </motion.h1>

      <div className="project-grid">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="project-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            <h2 className="project-title">{project.title}</h2>
            <p className="project-desc">{project.description}</p>

            <ul className="project-points">
              {project.details.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>

            {project.credentials && (
              <div className="credential-box">
                <div className="cred-title">Quick test accounts</div>
                <ul>
                  {project.credentials.map((c, idx) => (
                    <li key={idx}>
                      <b>{c.username}</b> &nbsp;/&nbsp;
                      <code>{c.password}</code>
                    </li>
                  ))}
                </ul>
                <div className="cred-note">Free tier — cold start possible</div>
              </div>
            )}

            <div className="project-tech">
              {project.tech.map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.live} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;

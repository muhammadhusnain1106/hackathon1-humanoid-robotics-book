  
  // import React from 'react';
  // import Layout from '@theme/Layout';
  // import Link from '@docusaurus/Link';
  // import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
  // import styles from './index.module.css';

  // // ✅ ONLY EXISTING DOCS LINKS
  // const modules = [
  //   {
  //     title: 'Fundamentals of ROS',
  //     content:
  //       'Learn the basics of Robot Operating System, its architecture, and practical examples to control robots.',
  //     link: '/01-robotic-nervous-system-ros2',
  //   },
  //   {
  //     title: 'Physical AI Concepts',
  //     content:
  //       'Understand sensors, actuators, and AI principles that allow robots to perceive and interact with the environment.',
  //     link: '/02-digital-twin-gazebo-unity',
  //   },
  //   {
  //     title: 'Practical Exercises',
  //     content:
  //       'Hands-on exercises to implement robotics algorithms, simulations, and real-world applications.',
  //     link: '/03-ai-robot-brain-nvidia-isaac',
  //   },
  //   {
  //     title: 'AI Algorithms & Control',
  //     content:
  //       'Learn motion planning, control algorithms, and AI integration for humanoid robotics projects.',
  //     link: '/04-vision-language-action-vla',
  //   },
  //   {
  //     title: 'Sensors & Actuators',
  //     content:
  //       'Detailed study of sensors and actuators used in robotics and how to interface with them.',
  //     link: '/05-humanoid-robot-development',
  //   },
  //   {
  //     title: 'Advanced Robotics Projects',
  //     content:
  //       'Explore advanced humanoid robotics projects combining AI, control systems, and real-world problem solving.',
  //     link: '/06-conversational-robotics',
  //   },
  // ];

  // /* ✅ HEADER */
  // function HomepageHeader(): ReactNode {
  //   const { siteConfig } = useDocusaurusContext();

  //   return (
  //     <header className={styles.heroBanner}>
  //       <div
  //         className={styles.bannerContainer}
  //         style={{
  //           backgroundImage: 'url(/img/robotics-pic.gif)',
  //           backgroundSize: 'cover',
  //           backgroundPosition: 'center',
  //         }}
  //       >
  //         <div className={styles.bannerOverlay} />
  //         <div className={styles.bannerText}>
  //           <h1>{siteConfig.title}</h1>
  //           <p>
  //             Explore Humanoid Robotics & Physical AI. Learn principles behind
  //             intelligent machines and real-world applications.
  //           </p>
  //           <button
  //             className={styles.heroButton}
  //             onClick={() =>
  //               document
  //                 .getElementById('modules-section')
  //                 ?.scrollIntoView({ behavior: 'smooth' })
  //             }
  //           >
  //             Explore Modules 🚀
  //           </button>
  //         </div>
  //       </div>
  //     </header>
  //   );
  // }

  // /* ✅ HOME */
  // export default function Home(): ReactNode {
  //   return (
  //     <Layout title="Home" description="AI-Native Textbook Front Page">
  //       <HomepageHeader />

  //       <main className={styles.mainContent}>
  //         <section id="modules-section" className={styles.modulesSection}>
  //           <h2>Our Modules</h2>
  //           <p className={styles.modulesIntro}>
  //             Discover the structured learning path for Humanoid Robotics and Physical AI.
  //           </p>

  //           <div className={styles.modulesList}>
  //             {modules.map((mod, idx) => (
  //               <div key={idx} className={styles.moduleCard}>
  //                 <h3>{mod.title}</h3>
  //                 <p>{mod.content}</p>

  //                 <Link to={mod.link} className={styles.moduleButton}>
  //                   Read More
  //                 </Link>
  //               </div>
  //             ))}
  //           </div>
  //         </section>
  //       </main>
  //     </Layout>
  //   );
  // }





// import React from 'react';
// import Layout from '@theme/Layout';
// import Link from '@docusaurus/Link';
// import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
// import styles from './index.module.css';

// // ✅ Modules array (docs root = / because routeBasePath = '/')
// const modules = [
//   {
//     title: 'Robotic Nervous System (ROS 2)',
//     content:
//       'Learn the basics of Robot Operating System, its architecture, and practical examples to control robots.',
//     link: '/01-robotic-nervous-system-ros2',
//   },
//   {
//     title: 'Digital Twin (Gazebo & Unity)',
//     content:
//       'Understand sensors, actuators, and AI principles that allow robots to perceive and interact with the environment.',
//     link: '/02-digital-twin-gazebo-unity',
//   },
//   {
//     title: 'AI Robot Brain (NVIDIA Isaac)',
//     content:
//       'Hands-on exercises to implement robotics algorithms, simulations, and real-world applications.',
//     link: '/03-ai-robot-brain-nvidia-isaac',
//   },
//   {
//     title: 'Vision Language Action (VLA)',
//     content:
//       'Learn motion planning, control algorithms, and AI integration for humanoid robotics projects.',
//     link: '/04-vision-language-action-vla',
//   },
//   {
//     title: 'Humanoid Robot Development',
//     content:
//       'Detailed study of sensors and actuators used in robotics and how to interface with them.',
//     link: '/05-humanoid-robot-development',
//   },
//   {
//     title: 'Conversational Robotics',
//     content:
//       'Explore advanced humanoid robotics projects combining AI, control systems, and real-world problem solving.',
//     link: '/06-conversational-robotics',
//   },
// ];

// // ✅ Header Component
// function HomepageHeader() {
//   const { siteConfig } = useDocusaurusContext();

//   return (
//     <header className={styles.heroBanner}>
//       <div
//         className={styles.bannerContainer}
//         style={{
//           backgroundImage: 'url(/img/robotics-pic.gif)',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//         }}
//       >
//         <div className={styles.bannerOverlay} />
//         <div className={styles.bannerText}>
//           <h1>{siteConfig.title}</h1>
//           <p>
//             Explore Humanoid Robotics & Physical AI. Learn principles behind
//             intelligent machines and real-world applications.
//           </p>
//           <button
//             className={styles.heroButton}
//             onClick={() =>
//               document
//                 .getElementById('modules-section')
//                 ?.scrollIntoView({ behavior: 'smooth' })
//             }
//           >
//             Explore Modules 🚀
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }

// // ✅ Home Page
// export default function Home() {
//   return (
//     <Layout title="Home" description="AI-Native Textbook Front Page">
//       <HomepageHeader />

//       <main className={styles.mainContent}>
//         <section id="modules-section" className={styles.modulesSection}>
//           <h2>Our Modules</h2>
//           <p className={styles.modulesIntro}>
//             Discover the structured learning path for Humanoid Robotics and
//             Physical AI. Each module builds your knowledge and hands-on experience.
//           </p>

//           <div className={styles.modulesList}>
//             {modules.map((mod, idx) => (
//               <div key={idx} className={styles.moduleCard}>
//                 <h3>{mod.title}</h3>
//                 <p>{mod.content}</p>
//                 <Link to={mod.link} className={styles.moduleButton}>
//                   Read More
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </section>
//       </main>
//     </Layout>
//   );
// }



import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

// ✅ Modules array (docs root = / because routeBasePath = '/')
const modules = [
  {
    title: 'Robotic Nervous System (ROS 2)',
    content:
      'Learn the basics of Robot Operating System, its architecture, and practical examples to control robots.',
    link: '/01-robotic-nervous-system-ros2',
  },
  {
    title: 'Digital Twin (Gazebo & Unity)',
    content:
      'Understand sensors, actuators, and AI principles that allow robots to perceive and interact with the environment.',
    link: '/02-digital-twin-gazebo-unity',
  },
  {
    title: 'AI Robot Brain (NVIDIA Isaac)',
    content:
      'Hands-on exercises to implement robotics algorithms, simulations, and real-world applications.',
    link: '/03-ai-robot-brain-nvidia-isaac',
  },
  {
    title: 'Vision Language Action (VLA)',
    content:
      'Learn motion planning, control algorithms, and AI integration for humanoid robotics projects.',
    link: '/04-vision-language-action-vla',
  },
  {
    title: 'Humanoid Robot Development',
    content:
      'Detailed study of sensors and actuators used in robotics and how to interface with them.',
    link: '/05-humanoid-robot-development',
  },
  {
    title: 'Conversational Robotics',
    content:
      'Explore advanced humanoid robotics projects combining AI, control systems, and real-world problem solving.',
    link: '/06-conversational-robotics',
  },
];

// ✅ Header Component
function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className={styles.heroBanner}>
      <div
        className={styles.bannerContainer}
        style={{
          backgroundImage: 'url(/img/robot.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className={styles.bannerOverlay} />
        <div className={styles.bannerText}>
          <h1>{siteConfig.title}</h1>
          <p>
            Explore Humanoid Robotics & Physical AI. Learn principles behind
            intelligent machines and real-world applications.
          </p>
          <button
            className={styles.heroButton}
            onClick={() =>
              document
                .getElementById('modules-section')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Explore Modules 🚀
          </button>
        </div>
      </div>
    </header>
  );
}

// ✅ Home Page
export default function Home() {
  return (
    <Layout title="Home" description="AI-Native Textbook Front Page">
      <HomepageHeader />

      <main className={styles.mainContent}>
        <section id="modules-section" className={styles.modulesSection}>
          <h2>Our Modules</h2>
          <p className={styles.modulesIntro}>
            Discover the structured learning path for Humanoid Robotics and
            Physical AI. Each module builds your knowledge and hands-on experience.
          </p>

          <div className={styles.modulesList}>
            {modules.map((mod, idx) => (
              <div key={idx} className={styles.moduleCard}>
                <h3>{mod.title}</h3>
                <p>{mod.content}</p>
                <Link to={mod.link} className={styles.moduleButton}>
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Extra Section – After Modules ===== */}
        <section className={styles.extraSection}>
          <h2>Extra Insights 📘</h2>
          <p>Fun facts, practical tips, and AI applications from the book!</p>
          <div className={styles.extraBoxes}>
            <div className={styles.extraBox}>
              <h3>Robotic Sensors</h3>
              <p>Robots use sensors to perceive their environment accurately.</p>
            </div>
            <div className={styles.extraBox}>
              <h3>AI Brain</h3>
              <p>AI helps robots make decisions and adapt to new tasks.</p>
            </div>
            <div className={styles.extraBox}>
              <h3>Digital Twins</h3>
              <p>Simulate robots in virtual environments to optimize performance.</p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}










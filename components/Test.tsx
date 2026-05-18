// 'use client';
// import React, { useEffect, useState } from 'react';
// import './test.css';

// const imageData = Array(20).fill({
//   url: '/Images/Container.png',
//   title: 'Milestone',
//   text: 'Description here...',
// });

// const lowerImages = [
//   { url: '/Images/Container.png', title: '01', text: 'Dr. Agarwal finished her MBBS degree.' },
//   { url: '/Images/Container.png', title: '02', text: 'DNB Obstetrics & Gynaecology.' },
//   { url: '/Images/Container.png', title: '03', text: 'Fellowship in Reproductive Medicine.' },
//   { url: '/Images/Container.png', title: '04', text: 'Training in Embryology at NUS.' },
// ];

// const Page = () => {
//   // CHANGE THIS ONE NUMBER TO UPDATE THE WHOLE UI
//   const DIAMETER = 320;

//   const [scrollPercent, setScrollPercent] = useState(0);
//   const [rotation, setRotation] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollTop = window.scrollY;
//       const docHeight = document.documentElement.scrollHeight - window.innerHeight;
//       const progress = docHeight > 0 ? scrollTop / docHeight : 0;
//       setScrollPercent(progress);
//       setRotation(progress * 1500);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     // We pass the DIAMETER to CSS as a variable here
//     <div className="main-container" style={{ '--diameter': `${DIAMETER}px` }}>
//       {/* UPPER ARC */}
//       <div className="arc-upper">
//         {imageData.map((item, i) => {
//           const gap = 25; // Degrees between images
//           const totalRange = imageData.length * gap;

//           // The magic loop math:
//           // (index * gap + total_rotation) % total_range
//           // then we shift it so it centers on the arc (-200 offset)
//           let currentAngle = ((i * gap + rotation) % totalRange) - totalRange / 2;

//           // Clipping: Only show if it's in the top arc (-100 to 100)
//           if (currentAngle < -110 || currentAngle > 110) return null;

//           return (
//             <div
//               key={`upper-${i}`}
//               className="upper-wrapper"
//               style={{ transform: `rotate(${currentAngle}deg)` }}
//             >
//               <div className="image-card">
//                 <img src={item.url} alt="upper" />
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* LOWER ARC */}
//       <div className="arc-lower">
//         {lowerImages.map((item, i) => {
//           const targetAngle = i * (120 / (lowerImages.length - 1)) - 60;
//           const startTrigger = i * 0.15;
//           const endTrigger = startTrigger + 0.2;

//           let localProgress = (scrollPercent - startTrigger) / (endTrigger - startTrigger);
//           localProgress = Math.max(0, Math.min(1, localProgress));

//           const startAngle = -120;
//           const currentAngle = startAngle + localProgress * (targetAngle - startAngle);

//           return (
//             <div
//               key={`lower-${i}`}
//               className="lower-wrapper"
//               style={{
//                 transform: `rotate(${currentAngle}deg)`,
//                 opacity: localProgress,
//               }}
//             >
//               <div className="lower-content">
//                 <div className="icon-circle">
//                   <img src={item.url} alt="icon" />
//                 </div>
//                 {/* <div className="text-box">
//                   <h3>{item.title}</h3>
//                   <p>{item.text}</p>
//                 </div> */}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Page;

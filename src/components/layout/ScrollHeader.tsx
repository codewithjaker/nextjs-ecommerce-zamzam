// 'use client';
// import React, { useState, useEffect } from 'react';
// import Header from './Header';
// import HeaderWithMap from './HeaderWithMap';

// export default function ScrollHeader() {
//     const [prevScrollPos, setPrevScrollPos] = useState(0);
//     const [visible, setVisible] = useState(true);
//     const [hasScrolledPastHeader, setHasScrolledPastHeader] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             const currentScrollPos = window.scrollY;
//             const headerHeight = document.querySelector('.sticky-header')?.getBoundingClientRect()?.height || 70;

//             // Check if we've scrolled past the header
//             if (currentScrollPos > headerHeight) {
//                 setHasScrolledPastHeader(true);
//                 // Show header when scrolling up, hide when scrolling down
//                 setVisible(prevScrollPos > currentScrollPos);
//             } else {
//                 setHasScrolledPastHeader(false);
//                 setVisible(true);
//             }

//             setPrevScrollPos(currentScrollPos);
//         };

//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, [prevScrollPos]);

//     return (
//         <div
//             className={`sticky-header ${visible ? '' : 'header-hidden'} ${
//                 hasScrolledPastHeader ? '' : ''
//             }`}
//         >

//             <div className='d-lg-none'>
//                 <HeaderWithMap />
//             </div>
//             <div className='border-b'>
//                 <Header />
//             </div>
//             <div className='hidden d-lg-block'>
//                 <HeaderWithMap />
//             </div>
//         </div>
//     );
// }
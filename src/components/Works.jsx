import  {FaWandMagicSparkles} from 'react-icons/fa6';
import Bernardo from '../assets/GRAPHICS DESGN/Bernardo.png';
import EAPOSTER from '../assets/GRAPHICS DESGN/EAPOSTERLQ.jpg';
import FearNot from '../assets/GRAPHICS DESGN/fearnot.png';
import PRFK from '../assets/GRAPHICS DESGN/prfk.png';
import TheVoice from '../assets/GRAPHICS DESGN/THEVOICE.png';

import gotcha from '../assets/PRODUCT POSTER/gotcha.jpg';
import iskolbukol from '../assets/PRODUCT POSTER/iskolbukol.png';
import meltech from '../assets/PRODUCT POSTER/meltech.png';

import ClasSuspend from '../assets/COMICS/classSuspend.png';
import WorldsTeacher from '../assets/COMICS/worldsteacher.png';
import vincep1 from '../assets/COMICS/vincep1.png';
import vincep2 from '../assets/COMICS/vincep2.png';
import deathp1 from '../assets/COMICS/deathp1.jpeg';
import deathp2 from '../assets/COMICS/deathp2.jpeg';

import emared from '../assets/LOGO DESIGN/emared.png';
import keybo from '../assets/LOGO DESIGN/keyboloy.png';
import inheat from '../assets/LOGO DESIGN/inheat.png';

import emafront from '../assets/BUSINESS CARD/emrfront.png';
import emaback from '../assets/BUSINESS CARD/emrback.png';

import keyboback from '../assets/BUSINESS CARD/keybofront.png';
import keybofront from '../assets/BUSINESS CARD/keyboback.png';


import inheatfront from '../assets/BUSINESS CARD/inheatfront.png';
import inheatback from '../assets/BUSINESS CARD/inheatback.png';


//IMPORT 3D DESIGNS
// IMPORT 3D DESIGNS
import EveLeft from '../assets/3D MODEL OR DESIGN/EVEELEFT.png';
import EveRight from '../assets/3D MODEL OR DESIGN/EVEERIGHT.png';
import Cycle2 from '../assets/3D MODEL OR DESIGN/CYCLE2.png';
import Cycle3 from '../assets/3D MODEL OR DESIGN/CYCLE3.png';
import CycleWideShot from '../assets/3D MODEL OR DESIGN/CYCLEWIDESHOT.png';
import MoonView from '../assets/3D MODEL OR DESIGN/Moonview.png';
import RoomV1 from '../assets/3D MODEL OR DESIGN/roomv1.png';
import RoomV2 from '../assets/3D MODEL OR DESIGN/roomv2.png';
import RoomV3 from '../assets/3D MODEL OR DESIGN/roomv3.png';
import Armor from '../assets/3D MODEL OR DESIGN/armor.png';
import ScaryRoom1 from '../assets/3D MODEL OR DESIGN/scaryroom1.png';
import Rosa from '../assets/3D MODEL OR DESIGN/rosa.png';
import ScaryRoom2 from '../assets/3D MODEL OR DESIGN/scaryroom2.jpg';
   
    
//3D ANIMATIONS
import K5INTRO from '../assets/3D ANIMATION/K5INTRO.mp4';
import D3VIRUS from '../assets/3D ANIMATION/D3BIO VIRUS.mp4';
import EXTENT from '../assets/3D ANIMATION/EXTENT VIDEO.mp4';


//Import Videos
import DerictingVid from '../assets/Directing/Directing.mp4';
import Gotchmarketing from '../assets/Directing/Gotcha.mp4';
import Netadds from '../assets/Directing/Netflixadds.mp4';



import { useState, useEffect } from "react";

import { FaStar} from 'react-icons/fa6';



export default function Works() {
  const worksList = [
    "Sample movie poster",
    "Bullet Shells film poster",
    "Aparel & Garments",
    "PRFK - APEL",
    "The voice layout sample"
  ];

  const images = [
    Bernardo,
    EAPOSTER,
    FearNot,
    null,
    PRFK,
    TheVoice,
    null
  ];


const logos = [
  {
    company: "EMARED",
    description: "Clothing brand and printing shop",
    category: "Emblem Logo",
    logo: emared,
    cards: [emafront, emaback],
  },
  {
    company: "Key Boloy",
    description: "Key master and locksmith services",
    category: "Letter Mark",
    logo: keybo,
    cards: [keybofront, keyboback],
  },
  {
    company: "In Heat",
    description: "Spa and wellness las piñas",
    category: "Pictorial Mark",
    logo: inheat,
    cards: [inheatfront, inheatback],
  },
];


 const designs = [
    EveLeft, EveRight, Cycle2, Cycle3,  MoonView, CycleWideShot, RoomV1, RoomV2, RoomV3, Armor, Rosa, ScaryRoom1, ScaryRoom2,
  ];

   const animations = [
    {
      title: "K5 Intro",
      description: "A short intro animation for K5",
      file: K5INTRO
     },
     {
      title: "D3 Virus",
      description: "A 3D animation showcasing the D3BIO Anti virus",
      file: D3VIRUS
     },
     {
      title: "Extent",
      description: "An animation demonstrating the Extent concept",
      file: EXTENT
     }
  ];


 const [expanded, setExpanded] = useState({});
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsLargeScreen(window.innerWidth >= 768); // Tailwind md breakpoint
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const toggleExpand = (idx) => {
    setExpanded((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

 const [selectedImage, setSelectedImage] = useState(null);

  const ilustrations = [
    { src: vincep1, big: true },
    { src: ClasSuspend },
    { src: WorldsTeacher },
    { src: vincep2 },
    { src: deathp1 },
    { src: deathp2, wide: true },
  ];

  return (
    <>
      <div className="d-block text-center relative mt-4">
        <p className="ibm text-[22px] tracking-wide">Recent Works</p>
       
      </div>

      <div className="relative  md:grid md:grid-cols-12 gap-4 mt-5 p-4">
        {/* Left column - list */}
        <div className="col-span-3 p-4">
          <p className="ibm text-[18px] mt-8">GRAPHIC DESIGN</p>
          <ul className="space-y-1.5 mt-4 ibm">
            {worksList.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="mel-tertiary"><FaStar /></span>
                <span className="text-black">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column - images */}
        {images.map((img, index) => (
          <div key={index} className="col-span-3 p-2">
            {img ? (
              <img
                className="border-2 rounded-2xl border-red-500"
                src={img}
                alt={`Work ${index + 1}`}
              />
            ) : null}
          </div>
        ))}
      </div>
  

      <div className="relative mt-10">
    <p className='ibm text-[18px] text-center'> Product Poster</p>
      
        <div className="relative text-center md:grid md:grid-cols-12 gap-4 mt-5 p-4">
           <div className="col-span-4 p-4">
           <div className="d-block">
             <img src={meltech} />
             <p className='p-2'>MelTech x Mobile legends</p>
           </div>
           
           </div>

           <div className="col-span-4 p-4">
           <div className="d-block">
             <img src={gotcha} />
             <p className='p-2'>“Gotcha” self defensive device product poster</p>
           </div>
           
           </div>


           <div className="col-span-4 p-4">
           <div className="d-block">
             <img src={iskolbukol} />
             <p className='p-2'>A classic corn puffs “Iskolbukol” packaging design and poster</p>
           </div>
           
           </div>
          
          
        </div>



   </div>
   {/* Poster End */}

       <div className=" mt-10">
    <p className='ibm text-[18px] text-center p-3'>2D ARTS, COMIC, ILLUSTRATIONS</p>
       <div className="relative  grid grid-cols-12 gap-4 mt-5 p-4">
        {/* Left column - list */}
       </div>
<div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl">
        {ilustrations.map((img, i) => (
          <div
            key={i}
            className={`cursor-pointer ${img.big ? "col-span-2 row-span-2" : ""} ${
              img.wide ? "col-span-2" : ""
            }`}
            onClick={() => setSelectedImage(img.src)}
          >
            <img
              src={img.src}
              alt={`Bento ${i}`}
              className="w-full h-full object-cover rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full View"
            className="max-w-full max-h-full rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>


</div>


 <div className="p-4 sm:p-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {logos.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col"
          >
            {/* Info Section */}
            <div className="p-4 border-b">
             
            </div>

            {/* Logo */}
            <div className="cover p-4 bg-gray-50">
              <img
                src={item.logo}
                alt={item.company}
                className=" object-contain"
              />
            </div>

            {/* Business Cards */}
            <div className="grid grid-cols-2 gap-2 p-4 bg-gray-100">
              {item.cards.map((card, idx) => (
                <img
                  key={idx}
                  src={card}
                  alt={`${item.company} Card ${idx + 1}`}
                  className="w-full object-contain rounded"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

{/* 3D Designs & Animations Start */}
<div className="max-w-6xl mx-auto p-4">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

    {/* 3D Designs */}
    <div>
      <h2 className="text-center text-lg font-semibold mb-2">3D Designs</h2>
      {/* Scroll hint for mobile */}
      <p className="text-xs text-gray-500 text-center mb-2 md:hidden mel-tertiary">
        Swipe left or right to view more →
      </p>

      {/* Desktop grid / Mobile horizontal scroll */}
      <div className="flex overflow-x-auto flex-nowrap gap-2 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible">
        {designs.length > 0 ? (
          designs.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Design ${idx + 1}`}
              className="w-48 md:w-full h-32 md:h-auto object-cover rounded flex-shrink-0"
            />
          ))
        ) : (
          <div className="flex items-center justify-center w-full text-gray-400 bg-gray-50 border border-dashed border-gray-300 rounded">
            No designs available
          </div>
        )}
      </div>
    </div>

    {/* 3D Animation */}
    <div>
      <h2 className="text-center text-lg font-semibold mb-2">3D Animation</h2>
      {/* Scroll hint for mobile */}
      <p className="text-xs text-gray-500 text-center mb-2 md:hidden mel-tertiary">
        Swipe left or right to view more →
      </p>

      {/* Desktop grid / Mobile horizontal scroll */}
       
 <div className="flex overflow-x-auto flex-nowrap gap-2 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible">
      {animations.length > 0 ? (
        animations.map((animation, idx) => {
          const isVideo = animation.file.match(/\.(mp4|webm|ogg)$/i);
          const limit = isLargeScreen ? 50 : 10;
          const isLong = animation.description.length > limit;
          const showFull = expanded[idx];

          return (
            <div key={idx} className="flex-shrink-0 md:flex-shrink">
              {isVideo ? (
                <video
                  src={animation.file}
                  controls
                  className="w-48 md:w-full h-32 md:h-auto object-cover rounded"
                />
              ) : (
                <img
                  src={animation.file}
                  alt={animation.title}
                  className="w-48 md:w-full h-32 md:h-auto object-cover rounded"
                />
              )}

              <h3 className="font-medium mt-1">{animation.title}</h3>

              <p className="text-sm text-gray-500">
                {isLong && !showFull
                  ? animation.description.slice(0, limit) + "..."
                  : animation.description}
                {isLong && (
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="ml-1 mel-tertiary hover:underline"
                  >
                    {showFull ? "See less" : "See more"}
                  </button>
                )}
              </p>
            </div>
          );
        })
      ) : (
        <div className="flex items-center justify-center w-full text-gray-400 bg-gray-50 border border-dashed border-gray-300 rounded p-4">
          No videos available
        </div>
      )}
    </div>

      <p className="text-sm text-gray-500 text-center mt-2 md:hidden mel-tertiary">← Swipe to see more →</p>
    </div>
    </div>

  </div>

{/* 3D Designs & Animations End */}
 

 {/* The Story Teller */}
<div className="relative flex justify-center mt-40">
      
        <div className="w-180 p-12 border-2 rounded-md  border-gray-200">
           <span className='flex justify-center p-4 mel-tertiary'><FaWandMagicSparkles/></span>

           <p className='text-center'>A visionary storyteller responsible for overseeing the creative and technical aspects of filmmaking. A film director leads the production team, guiding thescript's interpretation, actor performances, and overall visual style. The editor shapes the narrative by selecting, arranging, and refining footage to createa cohesive and impactful final product. Together, these roles ensure a compelling cinematic experience.</p>
        </div>
</div>

{/* Vids Editing Director */}
<div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-40 w-full p-6 bg-black bg-gradient-to-b from-black to-gray-900 text-white">
  <div className="card p-4 rounded-lg shadow-lg">
    <video src={DerictingVid} controls className="w-full rounded" />
    <div className="vidtitle mt-2 text-lg">
      <span className="font-semibold">Title:</span> Directing Video
    </div>
  </div>

  <div className="card p-4 rounded-lg shadow-lg">
    <video src={Gotchmarketing} controls className="w-full rounded" />
    <div className="vidtitle mt-2 text-lg">
      <span className="font-semibold">Title:</span> Gotcha Advertisement
    </div>
  </div>

  <div className="card p-4 rounded-lg shadow-lg">
    <video src={Netadds} controls className="w-full rounded" />
    <div className="vidtitle mt-2 text-lg">
      <span className="font-semibold">Title:</span> Netflix Ads Parody
    </div>
  </div>

  
</div>

<div className="relative">
  <div className='text-center text-["18px"] mt-10 mb-10'><span className='mel-tertiary'>*</span><a target="_blank" href="https://emelioxcrunch5.artstation.com/">Viewmore</a><span className='mel-tertiary'>*</span></div>
</div>







     </>
   );
 }



 


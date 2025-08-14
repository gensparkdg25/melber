import Ornament from '../assets/Hero/Ornament.png';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import ProfilePhoto from '../assets/PROFILE PICTURE/MELPPNOBG.png'; 
import HireMeButtons from "./HiremeButtons";
import ViewCVButton from './ViewCVButton';

export default function Hero() {
  return (
    <div className="mt-10 md:mt-2  sm:p-20 p-4 bg-gradient-to-b from-[#C4C4C4] to-black min-h-screen w-full overflow-hidden">
      <div className="card  bg-white shadow-lg rounded-lg mt-20  ">
        <div className="flex justify-center ">
          <div>
            <div className="p-2"></div>
          </div>
          <div>
            <img src={Ornament} alt="Ornament" className="w-auto" />
          </div>
        </div>

        <div className=" flex justify-end mr-4 mb-4 ">
          <div className="">
            
              <a
              href="https://www.facebook.com/melbernard.espinosa"
              aria-label="Facebook"
              className=""
              target="_blank"
              rel="noopener noreferrer"
            >
             <FaFacebook className="hover:text-[#CF0F49] text-2xl text-black mr-1 -mt-4" />
            </a>
          </div>
          <div>
            <a
                 href="https://www.linkedin.com/in/mel-bernard-espinosa-746073377/"
                 aria-label="LinkedIn"
                 className=""
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <FaLinkedin className="hover:text-[#CF0F49] text-2xl text-black mr-2 -mt-4" />
               </a>
          </div>
          <div>
            <a
                 href="https://www.instagram.com/mel_bernards/"
                 aria-label="Instagram"
                 className=""
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <FaInstagram className="hover:text-[#CF0F49] text-2xl text-black mr-2 -mt-4" />
               </a>
          </div>
        </div>

        {/* Hero Name & CTA start */}
        <div class="flex source-serif">
          <div className="p-2:flex-8 flex-12  sm:mt-32 sm:p-12 ">
            <div className="block">
              <p className=" text-center  text-[42px] sm:text-start  md:text-[172px] font-bold tracking-wide">
                BERNARDO
              </p>
              <p className="text-[16px] sm:text-[32px] sm:text-start text-center sm:-mt-12">
                I create visuals that tell stories.
              </p>
              <div className="p-3  sm:flex sm:justify-start flex justify-center">
                <HireMeButtons />
               <ViewCVButton cvUrl="../assets/CV/Mel-CV.pdf" />

              </div>

              
               <div className="flex items-center justify-center sm:flex sm:justify-center"> 
                  <span className="ibm mel-tertiary text-[20px] sm:text-[44px] mt-2 sm:mt-5">*</span>
                  <div className=" role  ml-2  sm:text-[24px]"><p className='ibm'>Multimedia Artist</p></div>
                </div>
              <div className="block w-fit mx-auto   mt-4">
               
             
               <img className="sm:hidden h-full" src={ProfilePhoto} alt="Profile" /> 
                
              </div>

            </div>
            {/* blockend */}
          </div>

         <div className="hidden sm:flex  justify-center items-center">
              <img className=" h-full" src={ProfilePhoto} alt="Profile" />
          </div>
        </div>
      </div>
    </div>
  );
}

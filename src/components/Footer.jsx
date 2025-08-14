import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import BERFOOTER from '../assets/ABOUTME/BERNARDOFOOTER.png';
import GSLOGO from '../assets/GENSPARKLOGO/POWERED BY.png';
import { Link} from 'react-router-dom'
export default function Footer() {
   return (
     <>
       <div className="footer bg-[#161616] h-auto ">
         <div className="md:flex md:justify-evenly p-4 mt-5 text-white ">
           <div>
             <p className="ibm mt-4">MEL BERNARD ESPINOSA</p>
             <div className="block">
               <p className="ibm">I create</p>
               <p>visuals that</p>
               <p>tell stories.</p>
             </div>
           </div>

           <div>
             <p className="ibm mt-4">SOCIALS</p>
             <div className="flex mt-5">
               <a
                 href="https://www.facebook.com/melbernard.espinosa"
                 aria-label="Facebook"
                 className=""
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <FaFacebook className="hover:text-[#CF0F49] text-2xl text-white mr-2 -mt-4" />
               </a>
               <a
                 href="https://www.linkedin.com/in/mel-bernard-espinosa-746073377/"
                 aria-label="LinkedIn"
                 className=""
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <FaLinkedin className="hover:text-[#CF0F49] text-2xl text-white mr-2 -mt-4" />
               </a>
               <a
                 href="https://www.instagram.com/mel_bernards/"
                 aria-label="Instagram"
                 className=""
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <FaInstagram className="hover:text-[#CF0F49] text-2xl text-white mr-2 -mt-4" />
               </a>
             </div>
           </div>

           <div>
             <p className="ibm mt-4">CONTACT</p>
             <div className="block">
               <p>0909 5355 521</p>
               <p>melbernardespinosa122@gmail.com</p>
             </div>
           </div>

           <div>
             <p className="ibm mt-4">VISIT</p>
             <div className="[&>p]:hover:underline [&>p]:hover:text-[#CF0F49]">
               <p>
                 <Link to="/about">About Me</Link>
               </p>
               <p>
                 <Link to="/works">Works</Link>
               </p>
               <p>
                 <Link to="/services">Services</Link>
               </p>
             </div>
           </div>
         </div>

         <div className="BERFOT">
           <img
             src={BERFOOTER}
             alt="Footer Image"
             className="  object-cover "
           />
         </div>
<div className="flex flex-col items-center justify-center text-center mt-8">
  <p className="text-[#CF0F49] mb-5 text-5xl">*</p>


  <a target='_blank' href="https://www.facebook.com/profile.php?id=61578675141349"><img src={GSLOGO}  alt="GS Logo" /></a>
   <div className="text-xs text-gray-400 mb-5">
    © {new Date().getFullYear()} Melbernard Espinosa All rights reserved
  </div>
</div>

       </div>
     </>
   );
 }
 


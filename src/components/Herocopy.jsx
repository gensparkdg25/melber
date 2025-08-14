import Ornament from '../assets/Hero/Ornament.png';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import ProfilePhoto from '../assets/PROFILE PICTURE/MELPPNOBG.png';
import wave from '../assets/Hero/wave.png';
export default function Hero() {
  return (
    <div className="min-h-screen flex  overflow-hidden p-5">
       <div className="card mt-20 bg-white shadow-lg rounded-lg text-center h-full   w-full max-w-sm mx-auto sm:max-w-full sm:mx-0">
                  
                 

        <div className="flex justify-center ">
          <div>
            <div className="p-2"></div>
          </div>
          <div>
            <img src={Ornament} alt="Ornament" className="w-auto" />
          </div>
        </div>

        <div className=" flex justify-end mr-4 ">
          <div>
            <FaFacebook className="text-2xl text-black mr-1 -mt-4" />
          </div>
          <div>
            <FaInstagram className="text-2xl text-black mr-1 -mt-4" />
          </div>
          <div>
            <FaLinkedin className="text-2xl text-black -mt-4" />
          </div>
        </div>
        {/* Hero Name & CTA start */}
        <div className="p-3 text-center md:text-start">
  <h1 className="text-3xl md:text-[53px] font-bold source-serif">BERNARDO</h1>
  <p className="mt-1 ibm text-sm md:text-[14px]">
    I create visuals that tell stories.
  </p>
</div>
<div className="p-3 flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-2">
  <button className="bg-black text-white py-2 px-4 rounded">
    Hire me
  </button>
  <button className="bg-transparent text-black py-2 px-4 rounded border border-black">
    View CV
  </button>
</div>

        {/* Hero Name & CTA end */}

         {/* Hero role   start*/}
             <div className="relative">
             
               <div className="absolute top-40 left-8 right-0 text-center">
                <div className="display flex"> <span className='mel-tertiary text-[20px]'>*</span>
              <div className="role ibm">Multimedia Artist</div></div>
              <span><img src={wave} className='w-32' alt="" /></span>
               </div>
             
             </div>
             
            
        {/* Hero role end */}
        
            
           {/* Profile Photo */}
<div className="relative w-full h-[400px] ">
  <img className="absolute left-40 top-0 h-full" src={ProfilePhoto} alt="Profile" />
</div>

         

      </div>
    </div>
  );
}

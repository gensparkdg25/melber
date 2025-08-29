//About mel
import { FaGraduationCap} from 'react-icons/fa';
import melpp from '../assets/PROFILE PICTURE/mellpp.jpg';
import sunnuniv from '../assets/ABOUTME/sunn.png';
import techscribe from '../assets/ABOUTME/techno.png';
import k5logo from '../assets/ABOUTME/k5logo.png';

//Import tool use
import tools from '../assets/ABOUTME/tools.png';





export default function About() {



  return (
    <section>
      {/* About me page */}

  <div className="AboutMe">
       <p className="text-center ibm text-[22px] tracking-wide mt-30">About Me</p>

<div className="flex justify-center ">
<img className='object-cover border-1 rounded-[347px] h-110 mt-20' src={melpp} />
</div>


<p className="text-center ibm text-[22px] tracking-wide mt-5"><span className='mel-tertiary'>*</span>Multimedia Artist<span className='mel-tertiary'>*</span></p>
 
 <div className="block max-w-3xl mx-auto px-4 text-center">
  <p className="ibm text-[28px] tracking-wide mt-5">
    MEL BERNARD ESPINOSA
  </p>

  <p className="ibm text-[14px] tracking-wide mt-4">
    My name is Mel Bernard Espinosa, and I'm a multimedia artist who is imaginative, attentive, and passionate 
    about digital design and animation. My area of expertise is creating visually appealing content that 
    conveys concepts in an original and effective way. Whether it's social media graphics, animation video, 
    or branding images, I always make sure that every project has a strong message.
  </p>

  <p className="ibm text-[14px] tracking-wide mt-4">
    I've honed my technical execution and creative directing talents with a background in entertainment and 
    multimedia computing. Working with customers and companies to see their ideas through special, modern, 
    and efficient design solutions is something I like.
  </p>
</div>

<span className='flex justify-center mt-20'><FaGraduationCap className='text-4xl'/></span>
<p className='text-center ibm'>2024-2025</p>

<div className="flex justify-center">
  <div className="school">
    <img className='mt-20' src={sunnuniv} />
  </div>
</div>

<div className="text-center mt-5">
  <p>Bachelor of Science in Entertainment</p> 
    <p>and Multimedia Computing,<span className='mel-tertiary'> Major in Animation</span></p>
</div>
 <p className="text-center ibm text-[22px] tracking-wide mt-20">Work with</p>


<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center max-w-xl mx-auto mt-10">
  <div className="school text-center">
    <img className="mx-auto mb-4 w-32 h-auto" src={techscribe} alt="TechnoScribe" />
    <p className="ibm text-[18px]">TechnoScribe</p>
    <p className="ibm text-[12px]">Layout Artist And Cartoonist</p>
  </div>

  <div className="school text-center">
    <img className="mx-auto mb-4 w-32 h-auto" src={k5logo} alt="K5 Company" />
    <p className="ibm text-[18px]">K5 News FM</p>
    <p className="ibm text-[12px]">Animator and Video Editor</p>
  </div>
</div>

<p className="text-center ibm text-[22px] tracking-wide mt-20">SKILLS</p>

<div className="skills text-center sm:block md:flex md:justify-center md:gap-5 p-4">
  <p><span className='mel-tertiary mt-3'>*</span>Graphic Design</p>
  <p><span className='mel-tertiary mt-3'>*</span>2D AND 3D Animation</p>
  <p><span className='mel-tertiary mt-3'>*</span>Creative Problem Solving</p>
  <p><span className='mel-tertiary mt-3'>*</span>Motion Graphics & Visual Effect</p>
  <p><span className='mel-tertiary mt-3'>*</span>Team collaboration in Multimedia Projects</p>
</div>

<div className="tools p-4">
  <p className="text-center ibm text-[22px] tracking-wide mt-20">Tools I’m Using</p>
   <div className= "flex justify-center">
    <img className='mt-20' src={tools} />
   </div>
</div>
</div>




    </section>
  );
}

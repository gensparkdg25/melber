import {
  FaPencilAlt, FaCogs, FaDesktop, FaFilm,
  FaFacebook, FaVideo, FaChalkboard, FaTh, FaPrint
} from 'react-icons/fa';

export default function Services() {
  const services = [
    { icon: <FaPencilAlt />, title: "Graphic Design", desc: "Creative visual solutions tailored for digital and print media." },
    { icon: <FaCogs />, title: "Logo & Branding Design", desc: "Crafting unique brand identities that leave a lasting impression." },
    { icon: <FaDesktop />, title: "Motion Graphics", desc: "Dynamic animated visuals to elevate your content and storytelling." },
    { icon: <FaFilm />, title: "2D and 3D Animation", desc: "Engaging frame-by-frame animations for explainer videos, ads, and more." },
    { icon: <FaFacebook />, title: "Social Media Visuals", desc: "Eye-catching content optimized for Instagram, Facebook, and other platforms." },
    { icon: <FaVideo />, title: "Video Editing", desc: "Professional video cuts, transitions, and effects to bring your story to life." },
    { icon: <FaChalkboard />, title: "Presentation Design", desc: "Polished and visually consistent slides for business or creative use." },
    { icon: <FaTh />, title: "YouTube Thumbnail & Banner", desc: "Click-worthy thumbnails and banners that grow your YouTube channel." },
    { icon: <FaPrint />, title: "Layout & Print Design", desc: "Clean, compelling designs for promotional and printed materials." }
  ];

  return (
    <div className="bg-black py-10">
      <h2 className="text-white text-center text-[22px] font-light mt-20 mb-10 ibm">Service</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center max-w-[1180px] mx-auto">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="bg-white rounded-lg shadow hover:shadow-lg transition text-center flex flex-col items-center justify-center p-6"
            style={{ width: "360px", height: "264px" }}
          >
            <div className="text-red-500 text-4xl mb-4">
              {service.icon}
            </div>
            <h3 className="text-lg font-bold uppercase">{service.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

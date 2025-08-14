import React from "react";

const ContactMeButton = () => {
  const handleContactClick = () => {
    const email = "melbernardespinosa122@gmail.com";
    const subject = "Project Inquiry";
    const body = `Hi Mel,\n\nI would like to discuss a project with you. Please let me know when you're available to talk.\n\nThanks,\n[Your Name]`;
    
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <button
      onClick={handleContactClick}
      className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
    >
      Contact Me
    </button>
  );
};

export default ContactMeButton;

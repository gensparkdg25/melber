import cvFile from "../assets/CV/Mel-CV.pdf";
const ViewCVButton = () => {
  const handleClick = () => {
    window.open(cvFile, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="bg-transparent text-black py-2 px-4 rounded border border-black hover:bg-[#CF0F49] hover:text-white transition-colors duration-200"
    >
      View CV
    </button>
  );
};

export default ViewCVButton;

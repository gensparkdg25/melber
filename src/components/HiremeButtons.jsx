export default function HireMeButtons() {
  const openEmail = (email, subjectText, bodyText) => {
    const emailEncoded = encodeURIComponent(email);
    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

    if (isMobile) {
      // Open in a blank page even for mailto
      window.open(`mailto:${email}?subject=${subject}&body=${body}`, "_blank");
    } else {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailEncoded}&su=${subject}&body=${body}`;
      window.open(gmailUrl, "_blank");
    }
  };

  return (
    <div className="flex gap-4">
      <button
        onClick={() =>
          openEmail(
            "melbernardespinosa122@gmail.com",
            "Interested in Hiring You",
            `Hi Mel,

I am interested in working with you. Please let me know your availability and rates.

Thanks,
[Your Name]`
          )
        }
        className="bg-black text-white px-4 py-2 rounded mr-2 hover:bg-[#CF0F49]"
      >
        Hire Me
      </button>
    </div>
  );
}

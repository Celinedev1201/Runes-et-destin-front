export default function HomeVideo() {
  return (
    <>
      {/* MOBILE */}
      <div className="block md:hidden absolute inset-0">
        <img
          src="../../../images/image_mobile.png"
          alt="Hero"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* TABLETTE + DESKTOP */}
      <div className="hidden md:block absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-top"
        >
          <source src="../../../videos/video_site.mp4" type="video/mp4" />
        </video>
      </div>
    </>
  );
}

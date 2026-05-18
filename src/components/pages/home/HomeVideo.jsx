export default function HomeVideo() {
  return (
    <>
        {/* MOBILE */}
        <div className="block md:hidden w-full h-[60vh]">
          <img
            src="../../../src/assets/images/image_mobile.png"
            alt="Hero"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* TABLETTE + DESKTOP */}
        <div className="hidden md:block relative w-full h-[60vh] lg:h-screen overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-top"
          >
            <source
              src="../../../src/assets/videos/video_site.mp4"
              type="video/mp4"
            />
          </video>
        </div>
    </>
  );
}
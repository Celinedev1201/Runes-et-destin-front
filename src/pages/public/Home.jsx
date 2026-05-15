export default function Home() {
  return (
    <div className="hidden md:block relative w-full h-[60vh] lg:h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-top"
      >
        <source src="../../../src/assets/videos/video_site.mp4" type="video/mp4" />
      </video>

      <div className="relative z-10 flex items-center justify-center h-full lg:pt-20">
        <h1 className="text-white text-4xl">Ton contenu</h1>
      </div>
    </div>
  );
}
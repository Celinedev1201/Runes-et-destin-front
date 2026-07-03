export default function HomeVideo() {
  return (
    <div className="absolute inset-0 hidden lg:block">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-full object-cover object-top"
      >
        <source src="../../../videos/video_site.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

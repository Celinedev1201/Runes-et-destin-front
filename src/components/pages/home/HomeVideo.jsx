import heroVideo from "../../../assets/critical/video_site.mp4";

export default function HomeVideo() {
  return (
    <div className="absolute inset-0 hidden lg:block">
      <video
        autoPlay
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover object-top"
      >
        <source src={heroVideo} type="video/mp4" media="(min-width: 1024px)" />
      </video>
    </div>
  );
}

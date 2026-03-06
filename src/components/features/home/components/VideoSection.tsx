export default function VideoSection() {
  return (
    <div>
      <div className="bg-section-gradient 2xl:rounded-t-xl bg-center bg-cover bg-no-repeat h-24"></div>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        poster="/images/video-poster.jpg"
        className=""
      >
        <source
          src="https://images.topwatch.md/products/static_images/video-watch.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
}

export default function Home() {
  const memes = [
    {
      url: "https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      alt: "Funny cat",
      rotation: -6,
    },
    {
      url: "https://images.pexels.com/photos/1629781/pexels-photo-1629781.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      alt: "Chill dog",
      rotation: 4,
    },
    {
      url: "https://images.pexels.com/photos/3573351/pexels-photo-3573351.png?auto=compress&cs=tinysrgb&w=300&h=300",
      alt: "Relax time",
      rotation: -3,
    },
    {
      url: "https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      alt: "Beach vibes",
      rotation: 8,
    },
    {
      url: "https://images.pexels.com/photos/1619690/pexels-photo-1619690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      alt: "Sleep mode",
      rotation: -5,
    },
    {
      url: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      alt: "Party time",
      rotation: 7,
    },
  ];

  const emojis = [
    { emoji: "😂", delay: "0s", x: "10%", y: "20%" },
    { emoji: "😴", delay: "0.5s", x: "85%", y: "15%" },
    { emoji: "🏖️", delay: "1s", x: "15%", y: "75%" },
    { emoji: "🎉", delay: "1.5s", x: "80%", y: "70%" },
    { emoji: "☀️", delay: "2s", x: "50%", y: "10%" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 animate-gradient">
      {/* Floating Emojis */}
      {emojis.map((item, index) => (
        <span
          key={index}
          className="absolute text-4xl animate-float"
          style={{
            left: item.x,
            top: item.y,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </span>
      ))}

      {/* Main Container */}
      <div className="relative flex min-h-screen items-center justify-center p-4">
        {/* Meme Images - Desktop Layout */}
        <div className="absolute inset-0 hidden md:flex items-center justify-center">
          <div className="relative w-full max-w-6xl h-full flex items-center justify-center">
            {/* Top row */}
            <div
              className="absolute meme-image"
              style={{
                top: "10%",
                left: "15%",
                transform: `rotate(${memes[0].rotation}deg)`,
              }}
            >
              <img
                src={memes[0].url}
                alt={memes[0].alt}
                className="w-32 h-32 object-cover rounded-lg shadow-2xl border-4 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
              />
            </div>

            <div
              className="absolute meme-image"
              style={{
                top: "15%",
                right: "15%",
                transform: `rotate(${memes[1].rotation}deg)`,
              }}
            >
              <img
                src={memes[1].url}
                alt={memes[1].alt}
                className="w-32 h-32 object-cover rounded-lg shadow-2xl border-4 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
              />
            </div>

            {/* Middle row */}
            <div
              className="absolute meme-image"
              style={{
                top: "45%",
                left: "5%",
                transform: `rotate(${memes[2].rotation}deg)`,
              }}
            >
              <img
                src={memes[2].url}
                alt={memes[2].alt}
                className="w-40 h-40 object-cover rounded-lg shadow-2xl border-4 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
              />
            </div>

            <div
              className="absolute meme-image"
              style={{
                top: "45%",
                right: "5%",
                transform: `rotate(${memes[3].rotation}deg)`,
              }}
            >
              <img
                src={memes[3].url}
                alt={memes[3].alt}
                className="w-40 h-40 object-cover rounded-lg shadow-2xl border-4 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
              />
            </div>

            {/* Bottom row */}
            <div
              className="absolute meme-image"
              style={{
                bottom: "10%",
                left: "20%",
                transform: `rotate(${memes[4].rotation}deg)`,
              }}
            >
              <img
                src={memes[4].url}
                alt={memes[4].alt}
                className="w-32 h-32 object-cover rounded-lg shadow-2xl border-4 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
              />
            </div>

            <div
              className="absolute meme-image"
              style={{
                bottom: "15%",
                right: "20%",
                transform: `rotate(${memes[5].rotation}deg)`,
              }}
            >
              <img
                src={memes[5].url}
                alt={memes[5].alt}
                className="w-32 h-32 object-cover rounded-lg shadow-2xl border-4 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
              />
            </div>
          </div>
        </div>

        {/* Center Content */}
        <div className="relative z-10 text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white uppercase mb-4 drop-shadow-2xl animate-pulse-slow">
            SAYA CUTI
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-white uppercase drop-shadow-2xl">
            TERIMAKASIH
          </h2>

          {/* Mobile Meme Grid */}
          <div className="md:hidden grid grid-cols-3 gap-4 mt-12 px-4">
            {memes.map((meme, index) => (
              <div
                key={index}
                className="meme-image"
                style={{
                  transform: `rotate(${meme.rotation}deg)`,
                }}
              >
                <img
                  src={meme.url}
                  alt={meme.alt}
                  className="w-full aspect-square object-cover rounded-lg shadow-xl border-2 border-white transition-transform duration-300 hover:scale-110 hover:rotate-12"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="absolute bottom-8 left-0 right-0 text-center px-4">
        <p className="text-white text-sm md:text-base font-medium drop-shadow-lg max-w-2xl mx-auto bg-black/20 backdrop-blur-sm rounded-full py-3 px-6">
          Saat ini saya sedang cuti. Mohon tinggalkan pesan, nanti saya balas setelah kembali.
        </p>
      </div>
    </div>
  );
}

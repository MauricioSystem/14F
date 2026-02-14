import '../styles/frames.scss';

interface FramedImageProps {
  src: string;
  alt: string;
  frameType: 'roses' | 'neon' | 'space' | 'onepiece';
}

const FramedImage = ({ src, alt, frameType }: FramedImageProps) => {
  const getSmallEmojis = () => {
    switch (frameType) {
      case 'roses':
        return '🌹 🌸 🌺 💐 🌷 🌹 🌸 🌺 💐 🌷 🌹 🌸 🌺 💐 🌷 🌹 🌸 🌺 💐 🌷 🌹 🌸 🌺 💐 🌷';
      case 'neon':
        return '💡 ⚡ 🔮 ✨ 💫 🌟 ⚡ 💡 ✨ 💫 🌟 💡 ⚡ 🔮 ✨ 💫 🌟 ⚡ 💡 ✨ 💫 🌟';
      case 'space':
        return '⭐ 🌟 ✨ 🌙 🪐 🌌 ⭐ 🌟 ✨ 🌙 🪐 🌌 ⭐ 🌟 ✨ 🌙 🪐 🌌 ⭐ 🌟 ✨ 🌙 🪐 🌌';
      case 'onepiece':
        return '🏴‍☠️ ⚓ 🗺️ 💰 🏴‍☠️ ⚓ 🗺️ 💰 🏴‍☠️ ⚓ 🗺️ 💰 🏴‍☠️ ⚓ 🗺️ 💰 🏴‍☠️ ⚓ 🗺️ 💰';
      default:
        return '';
    }
  };

  return (
    <div className={`frame-container frame-${frameType}`}>
      <div className="small-emojis-around">{getSmallEmojis()}</div>
      {frameType === 'neon' && <div className="neon-corner-4">💡</div>}
      <img src={src} alt={alt} />
    </div>
  );
};

export default FramedImage;

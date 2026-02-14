import '../styles/frames.scss';

interface CartaModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  text: string;
  color: string;
}

const CartaModal = ({ isOpen, onClose, title, text, color }: CartaModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black bg-opacity-80 backdrop-blur-md transition-opacity duration-500"
        onClick={onClose}
      ></div>
      <div 
        className="relative z-10 rounded-3xl p-12 shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-all duration-500 animate-scale-in bg-black bg-opacity-90"
        style={{
          border: `4px solid ${color}`,
          boxShadow: `0 0 60px ${color}CC, 0 0 100px ${color}99, inset 0 0 40px ${color}33`
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-4xl font-bold text-white hover:text-gray-300 transition-colors duration-200 w-12 h-12 flex items-center justify-center rounded-full bg-black bg-opacity-50 hover:bg-opacity-70"
          style={{
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)'
          }}
        >
          ×
        </button>
        <h2 
          className="text-5xl font-bold mb-8 text-center"
          style={{
            color: color,
            textShadow: '0 0 20px rgba(255, 255, 255, 0.5), 0 0 40px ' + color + '80, 2px 2px 4px rgba(0, 0, 0, 0.8)'
          }}
        >
          {title}
        </h2>
        <div 
          className="text-xl leading-relaxed text-white whitespace-pre-line"
          style={{
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)'
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};

export default CartaModal;

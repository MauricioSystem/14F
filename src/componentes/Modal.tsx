import '../styles/space.scss';

interface ModalProps {
  isOpen: boolean;
  onNext: () => void;
}

const Modal = ({ isOpen, onNext }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-md transition-opacity duration-500"></div>
      <div className="relative z-10 bg-gradient-to-br from-wine-dark via-wine-red to-wine-dark rounded-2xl p-12 shadow-2xl border-2 border-wine-light transform transition-all duration-500 animate-scale-in max-w-md w-full mx-4">
        <h2 className="text-white text-4xl font-bold mb-8 text-center drop-shadow-2xl" style={{
          textShadow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 20px rgba(255, 255, 255, 0.3), 0 0 30px rgba(255, 255, 255, 0.2)'
        }}>
          ¿Lista para recibir tu regalo??
        </h2>
        <div className="flex justify-center">
          <button
            onClick={onNext}
            className="bg-wine-light hover:bg-wine-red text-white font-bold py-4 px-8 rounded-lg text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border-2 border-white border-opacity-40 hover:border-opacity-60"
            style={{
              textShadow: '0 0 5px rgba(255, 255, 255, 0.5)',
              boxShadow: '0 0 15px rgba(114, 47, 55, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.1)'
            }}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;

import { useState } from 'react';
import SpaceBackground from '../componentes/SpaceBackground';
import Modal from '../componentes/Modal';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleScreenClick = () => {
    setIsModalOpen(true);
  };

  const handleNext = () => {
    navigate('/second-page');
  };

  return (
    <div className="relative w-full h-screen cursor-pointer" onClick={handleScreenClick}>
      <SpaceBackground />
      <Modal isOpen={isModalOpen} onNext={handleNext} />
    </div>
  );
};

export default HomePage;

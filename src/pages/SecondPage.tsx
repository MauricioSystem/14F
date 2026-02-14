import { useState } from 'react';
import SpaceBackground from '../componentes/SpaceBackground';
import FramedImage from '../componentes/FramedImage';
import CartaModal from '../componentes/CartaModal';
import photo1 from '../utils/photo1.jpeg';
import photo2 from '../utils/photo2.jpeg';
import photo3 from '../utils/photo3.jpeg';
import photo4 from '../utils/photo4.jpeg';

const SecondPage = () => {
  const [openModal, setOpenModal] = useState<number | null>(null);

  const cartas = [
    {
      title: 'Al amor de mi vida',
      text: 'Desde que llegaste a mi mundo, todo tiene un color más intenso y un sentido más profundo. Eres esa calma que encuentra mi corazón en medio del caos, la sonrisa que ilumina mis días y la razón por la que creo aún más en los sueños compartidos. Amar contigo se ha vuelto mi lugar favorito, porque en tus abrazos encuentro paz, en tu mirada encuentro hogar y en tu compañía descubro cada día una nueva forma de felicidad. Gracias por existir, por elegirme y por enseñarme que el amor verdadero no solo se dice, se demuestra en cada detalle, en cada momento y en cada latido que hoy y siempre será para ti.',
      color: '#ff4d8a'
    },
    {
      title: 'un poema aro aro aro ',
      text: 'Entre estrellas aprendí a nombrarte porque brillas incluso sin hablar,eres el sueño que quiero abrazartey el destino al que siempre quiero llegar. Eres la calma después de la tormenta,la melodía que me enseña a sentirla historia más bella que el alma cuenta y el motivo más dulce para sonreír. Te amo en silencio, te amo en voz alta, te amo en cada instante que puedo vivir, porque eres mi todo, lo que nunca me falta, mi razón favorita para existir. 💖',
      color: '#00ffff'
    },
    {
      title: 'Anime y vinito ',
      text: 'Mi cariño por ti es tan grande como la aventura de One Piece, porque a tu lado siento que puedo navegar cualquier mar y enfrentar cualquier tormenta mientras persigo mis sueños contigo. Eres la fuerza que me inspira a nunca rendirme, como el camino ninja en Naruto, recordándome que cuando hay alguien importante por quien luchar, todo esfuerzo vale la pena. Y así como en Jujutsu Kaisen, donde la valentía nace incluso en medio de las batallas más difíciles, tu presencia me da el valor para enfrentar cualquier desafío, porque saber que estás conmigo convierte cada día en una historia que quiero seguir escribiendo a tu lado.',
      color: '#8a2be2'
    },
    {
      title: 'espoiler de la musica q estoy escribiendo xd odaaa!!!',
      text: 'Podría pasar mil tormentas y aun así elegiría quedarme contigo, porque incluso en los días grises tu amor se vuelve mi refugio. Si alguna vez el mundo pesa demasiado, quiero ser ese abrazo donde puedas descansar, ese lugar donde las lágrimas se transformen en calma y donde recordemos que.....',
      color: '#cd853f'
    }
  ];

  const handleImageClick = (index: number) => {
    setOpenModal(index);
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };

  return (
    <div className="relative w-full h-screen overflow-auto">
      <SpaceBackground blurred={openModal !== null} />
      <div className={`relative z-10 flex items-center justify-center min-h-screen py-10 transition-opacity duration-500 ${openModal !== null ? 'opacity-30' : 'opacity-100'}`}>
        <div className="images-grid">
          <div onClick={() => handleImageClick(0)} className="cursor-pointer">
            <FramedImage src={photo1} alt="Foto 1" frameType="roses" />
          </div>
          <div onClick={() => handleImageClick(1)} className="cursor-pointer">
            <FramedImage src={photo2} alt="Foto 2" frameType="neon" />
          </div>
          <div onClick={() => handleImageClick(2)} className="cursor-pointer">
            <FramedImage src={photo3} alt="Foto 3" frameType="space" />
          </div>
          <div onClick={() => handleImageClick(3)} className="cursor-pointer">
            <FramedImage src={photo4} alt="Foto 4" frameType="onepiece" />
          </div>
        </div>
      </div>
      {cartas.map((carta, index) => (
        <CartaModal
          key={index}
          isOpen={openModal === index}
          onClose={handleCloseModal}
          title={carta.title}
          text={carta.text}
          color={carta.color}
        />
      ))}
    </div>
  );
};

export default SecondPage;

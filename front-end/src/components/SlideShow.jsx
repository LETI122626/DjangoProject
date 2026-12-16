import { useState, useEffect } from 'react';
import img from './img.png';
import img1 from './img_1.png';
import img2 from './img_2.png';
import img3 from './img_3.png';


const imagens = [img, img1, img2, img3];


function Slideshow() {
  const [index, setIndex] = useState(0);

  const proximaImagem = () => {
    setIndex((prevIndex) => (prevIndex + 1) % imagens.length);
  };

  const imagemAnterior = () => {
    setIndex((prevIndex) => (prevIndex - 1 + imagens.length) % imagens.length);
  };

  // Temporizador automático (muda a cada 3 segundos)
  useEffect(() => {
    const temporizador = setInterval(proximaImagem, 3000);
    return () => clearInterval(temporizador); // Limpa o temporizador ao sair da página
  }, []);

  return (
    <div style={{ textAlign: 'center', margin: '30px auto', maxWidth: '800px' }}>
      <img
        src={imagens[index]}
        alt={`Campo ${index + 1}`}
        style={{
          width: '100%',
          height: '400px',
          objectFit: 'cover',
          borderRadius: '10px',
        }}
      />

      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
        <button className="btn btn-warning" onClick={imagemAnterior}>
          Anterior
        </button>
        <button className="btn btn-warning" onClick={proximaImagem}>
          Seguinte
        </button>
      </div>
    </div>
  );
}

export default Slideshow;
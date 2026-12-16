import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header';
import './Principal.css';
import Slideshow from './SlideShow.jsx';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <h1 className="titulo-homepage">
        Diversos Campos de diferentes desportos
      </h1>
      <p className="texto-homepage">
        O polidesportivo tem à disposição campo de padel, de futsal, campo de
        basketball e campo de volleyball. Também tem à disposição as bolas para
        os diversos desportos. Para a utilização dos campos é necessário o
        respetivo aviso da sua utilização e a sua reserva.
      </p>
      <Slideshow />
      <p className="texto-homepage">
        Para a realização da reserva de campo é necessário efetuar o login.
        Também pode consultar os horários sem efetuar o login.
      </p>
      <div style={{ textAlign: 'center', margin: '15px 0' }}>
        <button className="buttons-default" onClick={() => navigate('/login')}>
          Iniciar Sessão
        </button>
      </div>
    </>
  );
}

export default Home;
import abelSportsLogo from './abelsports.jpg';
import './Principal.css';

function Header() {
  return (
    <div
      className="text-center"
      style={{
        backgroundColor: '#000000',
        width: '100%',
        padding: '0px 0'
      }}
    >
      <img src={abelSportsLogo} style={{ maxWidth: '600px', padding: '0px 0' }} />
    </div>
  );
}

export default Header;
import TitleImg from '../../assets/img/title.png';
import './TitleBox.css';

function TitleBox({ variant = 'main' }) {
  return (
    <div className={`title-img-container ${variant}`}>
      <img src={TitleImg} alt="Описание" className={`title-img ${variant}`} />
    </div>
  );
}

export default TitleBox;
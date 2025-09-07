import TitleImg from '../../assets/img/title.png';
import './TitleBox.css';

function TitleBox() {
  return (
    <div className="title-img-container">
      <img src={TitleImg} alt="Описание" className="title-img" />
    </div>
  );
}

export default TitleBox;
import Header from '../../components/Header/Header'
import TitleBox from '../../components/TitleBox/TitleBox';
import LoginForm from '../../components/LoginForm/LoginForm';
import BgImage from '../../assets/img/back_img.png';


const MainPage = () => {
  return (
    <div className='main-page' style={{ backgroundImage: `url(${BgImage})` }}>
      <Header />
      <TitleBox />
      <LoginForm/>
    </div>
  );
};

export default MainPage;
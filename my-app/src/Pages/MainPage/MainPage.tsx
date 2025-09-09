import Header from '../../components/Header/Header'
import TitleBox from '../../components/TitleBox/TitleBox';

import BgImage from '../../assets/img/back_img.png';
import AuthForm from '../../components/AuthForm/AuthForm';


const MainPage = () => {
  return (
    <div className='main-page' style={{ backgroundImage: `url(${BgImage})` }}>
      <Header />
      <TitleBox variant="main" /> 
      <AuthForm type="login"/>
    </div>
  );
};

export default MainPage;
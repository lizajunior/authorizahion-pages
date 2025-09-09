import Header from '../../components/Header/Header'
import TitleBox from '../../components/TitleBox/TitleBox';
import AuthForm from '../../components/AuthForm/AuthForm';
import BgImage from '../../assets/img/back_img.png';

const LoginPage = () => {
  return (
    <div className="main-page" style={{ backgroundImage: `url(${BgImage})` }}>
      <Header />
      <TitleBox variant="login" /> 
      <AuthForm type="register"/>
    </div>
  );
};

export default LoginPage;
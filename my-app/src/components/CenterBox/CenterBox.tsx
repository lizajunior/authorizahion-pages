import './CenterBox.css'
import WelcomeMascot from '../../assets/img/mascot.png'

const CenterBox = () => {
  return (
    <div className='center-box'>
      <div className="speech-bubble">
        Играй, собирай фишки,
        получай подарки!
      </div>
      <div className='welcome-mascot'>
        <img src={WelcomeMascot} alt="Описание" className="welcome-mascot-img" />
      </div>
    </div>
    
  )
}

export default CenterBox
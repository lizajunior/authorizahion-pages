import Header from '../../components/Header/Header'
import TitleBox from '../../components/TitleBox/TitleBox';
import CenterBox from '../../components/CenterBox/CenterBox';
import Buttons from '../../components/Buttons/Buttons';
import Agreement from '../../components/Agreement/Agreement';

const EntryPage = () => {
  return (
    <div className="entry-page">
      <Header />
      <TitleBox />
      <CenterBox />
      <Buttons/>
      <Agreement />
    </div>
  );
};

export default EntryPage;
import style from './Title.module.css';
import { GithubIcon, LinkedinIcon, ResumeIcon } from '../Icons/Icons.jsx';
const Title = () => {
  return (
    <section className={style['title-all']}>
      <div className={style['title-me']}>
        <img
          src={`${import.meta.env.BASE_URL}images/resume_pic.webp`}
          alt='Portrait of Bénédicte Lagasse'
          width='80'
          height='80'
        />
        <div className={style['title-title']}>
          <h1>Bénédicte Lagasse</h1>
          <h2>Web Developer</h2>
        </div>
      </div>
      <div className={style['title-links']}>
        <a target='_blank' rel='noopener noreferrer' href={`${import.meta.env.BASE_URL}files/CV_Lagasse.pdf`}>
          <ResumeIcon className={style['link-icon']} />
          <p>resume</p>
        </a>
        <a target='_blank' rel='noopener noreferrer' href='https://github.com/Blacg13'>
          <GithubIcon className={style['link-icon']} />
          <p>github</p>
        </a>
        <a target='_blank' rel='noopener noreferrer' href='https://www.linkedin.com/in/b%C3%A9n%C3%A9dicte-lagasse/'>
          <LinkedinIcon className={style['link-icon']} />
          <p>linkedin</p>
        </a>
      </div>
    </section>
  );
};
export default Title;

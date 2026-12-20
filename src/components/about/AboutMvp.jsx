import './about.css';
import MVP from '../../img/mvp.webp'
import Award from '../../img/rajniaward.jpg'

export default function About() {
  return (
    <div className='a'>
      <div className="a-left">
        <div className="a-card bg"></div>
        <div className="a-card main">
          <img src={MVP} alt="" className="a-img" />
        </div>
      </div>
      <div className="a-right">
        <h1 className="a-title">About Me</h1>
        <p className="a-sub">
          A man of discipline, authority, and justice. Behind the calm eyes lies a
          past that even the most dangerous criminals fear.
        </p>
        <p className="a-desc">
          I am Muthuvel Pandian, a retired jailer who believes that justice must
          always prevail. My journey has been filled with challenges, powerful
          enemies, and battles fought in the shadows. I may have left the uniform
          behind, but the duty to protect the innocent never leaves me.
        </p>
        <div className="a-award">
          <img src={Award} alt="" className='a-award-img'/>
          <div className="a-award-texts">
            <h4 className="a-award-title">Padma Vibhushan (2016)</h4>
            <p className="a-award-desc">India's second-highest civilian honour, recognizing exceptional and distinguished service to the nation.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
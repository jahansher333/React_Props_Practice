import "./Card.css"
import { Bookmark } from 'lucide-react';

const Card = (props) => {

return (
    <>
      <div className="cards">
        <div className="Card">
          {/* div 1 */}
          <div className="img">
            <img
              src={props.img}
              alt="img"
              width={40}
              height={40}
            />
            <span className="bookmark">
              Save <Bookmark size={24} />
            </span>
          </div>
          {/* div 2 */}
          <div className="detail">
            <div className="company">
              <h1 className="title">{props.company}</h1>
              <span className="Timing">{props.day}</span>
            </div>
            <h1 className="rool">{props.roles}</h1>
            <div className="time_rool">
              <span className="timep">{props.time}</span>
              <span className="rools">{props.level}</span>
            </div>
          </div>
          <div>
            <hr className="line" />
            <div className="btn_loc">
              <div>
                <h1>{props.salary}</h1>
                <p>{props.location}</p>
              </div>
              <button className="btn">Apply Now</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;

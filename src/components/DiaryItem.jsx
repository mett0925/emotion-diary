import "./DiaryItem.css";
import { Link, useNavigate } from "react-router-dom";
import { getEmotionImage } from "./../util/getEmotionImage";
import Button from "./Button";

const DiaryItem = ({ id, emotionId, createdDate, content }) => {
  const nav = useNavigate();

  return (
    <div className="DiaryItem">
      <Link to={`/diary/${id}`} className="item-link">
        <div className={`img-section bg-${emotionId}`}>
          <img src={getEmotionImage(emotionId)} alt="" />
        </div>
        <div className="info-section">
          <div className="created-date">
            {new Date(createdDate).toLocaleDateString()}
          </div>
          <div className="content">{content}</div>
        </div>
      </Link>
      <div className="button-section">
        <Button onClick={() => nav(`/edit/${id}`)} text={"수정하기"} />
      </div>
    </div>
  );
};

export default DiaryItem;

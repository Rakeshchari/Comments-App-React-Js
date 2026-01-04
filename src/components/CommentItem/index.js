import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentsList, onClickDeleteButtonItem, onClickIsLike} = props
  const {id, name, comment, isLike, date} = commentsList

  const isLikeButton = () => {
    onClickIsLike(id)
  }
  const onClickDeleteButton = () => {
    onClickDeleteButtonItem(id)
  }
  return (
    <li>
      <div>
        <span>{name[0]}</span>
        <div>
          <h1>{name}</h1>
          <p className="time">{formatDistanceToNow(date)} ago</p>
          <p>{comment}</p>
        </div>
      </div>
      <div>
        <button type="button" onClick={isLikeButton}>
          <img
            src={
              isLike
                ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
            }
            alt="like"
          />
        </button>
        <button
          type="button"
          data-testid="delete"
          onClick={onClickDeleteButton}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png "
            alt="delete"
          />
        </button>
      </div>
    </li>
  )
}
export default CommentItem

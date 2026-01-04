import {useState} from 'react'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here

const Comments = () => {
  const [commentsList, setCommentsList] = useState([])
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')

  const onChangeName = event => {
    setName(event.target.value)
  }
  const onChangeComment = event => {
    setComment(event.target.value)
  }

  const onClickAddComment = () => {
    const newComment = {
      id: Date.now(),
      name,
      comment,
      isLike: false,
      date: new Date(),
    }
    setCommentsList(prev => [...prev, newComment])
    setName('')
    setComment('')
  }
  const onClickDeleteButtonItem = id => {
    setCommentsList(prev => prev.filter(each => each.id !== id))
  }

  const onClickIsLike = id => {
    setCommentsList(prev =>
      prev.map(eachItem =>
        eachItem.id === id ? {...eachItem, isLike: !eachItem.isLike} : eachItem,
      ),
    )
  }

  return (
    <div className="bg-container">
      <h1 className="comment-heading">Comments</h1>
      <div className="input-container">
        <form className="text-container" onSubmit={onClickAddComment}>
          <p className="sub-heading">Say something about 4.0 Technologies</p>

          <input
            type="text"
            value={name}
            placeholder="Your Name"
            onChange={onChangeName}
          />

          <textarea
            value={comment}
            placeholder="Your Comment"
            onChange={onChangeComment}
          />

          <button type="submit" className="AddCommentButton">
            Add Comment
          </button>
        </form>

        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
          />
        </div>
      </div>

      <p>{commentsList.length}Commments</p>
      <ul>
        {commentsList.map(eachComment => (
          <CommentItem
            key={eachComment.id}
            commentsList={eachComment}
            onClickIsLike={onClickIsLike}
            onClickDeleteButtonItem={onClickDeleteButtonItem}
          />
        ))}
      </ul>
    </div>
  )
}

export default Comments

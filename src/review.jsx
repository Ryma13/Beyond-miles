import "./review.css";
import { useState } from "react";
export default function Review() {
  const [review, setReview] = useState({
    name: "",
    Rating: "5",
    comment: "",
  });
  const [reviews, setReviews] = useState([
     { name: "Salma", Rating: "5", comment: "The sunset in the Atlas was worth every step." },
  { name: "Youssef", Rating: "4", comment: "Akchour was beautiful and our guide was kind." },
  { name: "Emma", Rating: "5", comment: "Easy to book and very well organised." },
  ]);
  const [error, SetError] = useState("");
  const handleChange = (e) => {
    const { value, name } = e.target;
    setReview({ ...review, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!review.name || !review.comment) {
      SetError("All fields are required");
      return;
    }
    SetError("");
    setReviews([review, ...reviews]);
    setReview({ name: "", Rating: 5, comment: "" });
    e.target.reset();
  };
  return (
    <div className="review">
      <section className="leftSide">
        <h2>How was your Road with us? </h2>
        
      </section>
      <section className="rightSide">
        <h3>Leave Your feedback</h3>
        <fieldset>
          <form onSubmit={handleSubmit}>
            Your Name
            <input
              type="text"
              onChange={handleChange}
              name="name"
              placeholder="Full Name"
            />
            Rating:
            <select onChange={handleChange} name="Rating">
              <option value="5">5/5</option>
              <option value="4">4/5</option>
              <option value="3">3/5</option>
              <option value="2">2/5</option>
              <option value="1">1/5</option>
            </select>
            Your comment
            <textarea
              placeholder="Tell us more "
              name="comment"
              onChange={handleChange}
            />
            <button>Submit feedback </button>
            {error ? <p className="error">{error}</p> : null}
          </form>
        </fieldset>
      </section>
      <section className="reviewList">
        {reviews.map((item, index) => (
          <div className="card" key={index}>
            <span>{"★".repeat(item.Rating)}{"☆".repeat(5 - item.Rating)}</span>
            <p>“{item.comment}”</p>
            {item.name}
          </div>
        ))}
      </section>
    </div>
  );
}

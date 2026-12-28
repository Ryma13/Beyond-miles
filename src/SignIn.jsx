import "./SignIn.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { AlertCircle } from "lucide-react";
export default function SignIn({ user, SetUser }) {
  const navigate = useNavigate();
  const [error, SetError] = useState("");
  const handleChange = (e) => {
    const { value, name } = e.target;

    SetUser((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const Regex = /^.{7,}$/;
    if (!user.name || !user.email || !user.mdp) {
      SetError("All field should be full");
    } else if (!user.email.includes("@")) {
      SetError("The email is not valid");
    } else if (!Regex.test(user.mdp)) {
      SetError("Password should contain at least 7 characters ");
    } else {
      navigate("/profile");
    }
  };
  return (
    <>
      <div className="signContainer">
        <div className="signLeft">
          <h1>Welcome to Beyond Miles</h1>
          <p>
            Sign in or create an account to unlock a more personalized travel
            experience. Save your favorite destinations, discover exclusive
            offers, and keep your travel inspirations all in one place.
          </p>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              placeholder="Your Full Name"
            />
            <input
              type="email"
              name="email"
              onChange={handleChange}
              placeholder="E-mail"
            />
            <input
              type="password"
              name="mdp"
              onChange={handleChange}
              placeholder="Password"
            />
            <button className="signButton">Sign in</button>
            <p
              className="error"
              style={{
                color: "#B54747",
                fontSize: "14px",
                fontFamily: "Arial",
                marginTop: "8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {error ? (
                <>
                  <AlertCircle size={16} />
                  {error}
                </>
              ) : (
                error
              )}
            </p>
            <p className="or">OR</p>
            <button className="googleButton">
              <span>G</span>
              Continue with Google
            </button>
          </form>
          <p className="signup">
            New to Beyond Miles?
            <a href=""> Create an account</a>
          </p>
        </div>
        <div className="signRight">
          <div className="qrPlaceholder">QR CODE</div>
          <h3>Or connect instantly</h3>
          <p>
            Scan the code with your phone to continue your journey with Beyond
            Miles.
          </p>
        </div>
      </div>
    </>
  );
}

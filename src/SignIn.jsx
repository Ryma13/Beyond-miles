import "./SignIn.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "./firebase";
export default function SignIn({ user, SetUser }) {
  const navigate = useNavigate();
  const [error, SetError] = useState("");

  const handleChange = (e) => {
    const { value, name } = e.target;
    SetUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.email || !user.mdp) {
      SetError("All fields are required");
    } else if (!user.email.includes("@")) {
      SetError("The email is not valid");
    } else if (user.mdp.length < 7) {
      SetError("Password should contain at least 7 characters");
    } else {
      SetError("");
      navigate("/profile");
    }
  };
  const handleGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const info= result.user;
      SetUser((prev) => ({ ...prev, name: info.displayName, email: info.email }));
    //   img:info.photoURL
      navigate("/profile");
    } catch (err) {
      console.log(err.code);
      SetError("Google sign-in failed, try again");
    }
  };
  return (
    <div className="signContainer">
      <div className="signLeft">
        <h1>Welcome Back !!</h1>

        <form onSubmit={handleSubmit} noValidate>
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
          {error ? (
            <p className="error">
              <AlertCircle size={16} />
              {error}
            </p>
          ) : null}

          <p className="or">OR</p>
          <button type="button" className="googleButton" onClick={handleGoogle}>
            <span>G</span> Continue with Google
          </button>
        </form>

        <p className="signup">
          New to Beyond Miles? <a href="">Create an account</a>
        </p>
      </div>
    </div>
  );
}

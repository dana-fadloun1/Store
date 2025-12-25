import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, register, resetState } from "../features/auth/authSlice";
import Spinner from "./Spinner";
import { useNavigate } from "react-router-dom";

const AuthCard = () => {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, isError, message, user } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (user) navigate("/profile");
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "register" && password !== confirmPassword) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }

    if (mode === "login") {
      dispatch(login({ email, password }));
    } else {
      dispatch(register({ username, email, password }));
    }
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow" style={{ width: 400 }}>
        <div className="card-body">
          <ul className="nav nav-pills nav-justified mb-3">
            <li className="nav-item">
              <button
                className={`nav-link ${mode === "login" ? "active" : ""}`}
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${mode === "register" ? "active" : ""}`}
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </li>
          </ul>

          {isError && <div className="alert alert-danger">{message}</div>}

          <form onSubmit={handleSubmit}>
            {mode === "register" && (
              <div className="mb-2">
                <input
                  className="form-control"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="mb-2">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {mode === "register" && (
              <div className="mb-2">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}

            {isLoading ? (
              <Spinner />
            ) : (
              <button className="btn btn-primary w-100">
                {mode === "login" ? "Login" : "Register"}
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthCard;

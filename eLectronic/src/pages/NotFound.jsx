import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container text-center mt-5">
      <h1>404</h1>
      <p>Page Not Found</p>
      <Link to="/" className="btn btn-primary">
        Home
      </Link>
    </div>
  );
};

export default NotFound;

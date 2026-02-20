import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="container-fluid p-0">
      <div className="start w-100">
        <h1 className="text-center pt-2 pt-lg-4 text-white text-shadow">
          Á.L.B. Ingatlanügynökség
        </h1>
        <div className="row justify-content-center">
          <div className="col-12 col-sm-6 text-center">
            <Link className="btn btn-primary" to="/listings">
              Nézze meg kínálatunkat!
            </Link>
          </div>
          <div className="col-12 col-sm-6 text-center">
            <Link className="btn btn-primary" to="/new">
              Hirdessen nálunk!
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";

function HandlekurvLenke({ antall }) {
  return (
    <div className="handlekurv-lenke-omrade">
      <Link
        className="handlekurv-lenke"
        to="/handlekurv"
        aria-label={`Handlekurv, ${antall} bestillinger`}
      >
        <svg
          className="handlekurv-ikon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="19" r="1.4" fill="currentColor" />
          <circle cx="18" cy="19" r="1.4" fill="currentColor" />
        </svg>
        <span>Handlekurv</span>
        <span className="handlekurv-antall">{antall}</span>
      </Link>
    </div>
  );
}

export default HandlekurvLenke;

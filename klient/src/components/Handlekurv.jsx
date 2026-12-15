import { Link } from "react-router-dom";

function formaterDato(dato) {
  const [år, måned, dag] = dato.split("-").map(Number);
  return new Intl.DateTimeFormat("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(år, måned - 1, dag));
}

function Handlekurv({ handlekurv, fjernFraHandlekurv }) {
  const samletPris = handlekurv.reduce(
    (sum, bestilling) => sum + bestilling.totalPris,
    0
  );

  return (
    <div className="handlekurv">
      <header className="handlekurv-topp">
        <div>
          <p className="handlekurv-overtekst">BESTILLINGENE DINE</p>
          <h2>Handlekurven</h2>
          <p className="handlekurv-intro">
            Se over oppholdene du har valgt før du går videre.
          </p>
        </div>
        <span className="handlekurv-bestillingsteller">
          {handlekurv.length} {handlekurv.length === 1 ? "bestilling" : "bestillinger"}
        </span>
      </header>

      {handlekurv.length === 0 ? (
        <div className="handlekurv-tom">
          <div className="handlekurv-tom-ikon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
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
          </div>
          <h3>Her var det litt tomt</h3>
          <p>Finn et hyggelig opphold, så dukker bestillingene opp her.</p>
          <Link className="handlekurv-utforsk" to="/hytter">
            Utforsk hytter
          </Link>
        </div>
      ) : (
        <>
          <div className="handlekurv-bestillinger">
            {handlekurv.map((bestilling, index) => (
              <article key={index} className="handlekurv-kort">
                <div className="handlekurv-kort-topp">
                  <div>
                    <p className="handlekurv-kort-overtekst">HYTTEOPPHOLD</p>
                    <h3>{bestilling.navn}</h3>
                  </div>
                  <p className="handlekurv-pris">
                    {bestilling.totalPris.toLocaleString("nb-NO")} kr
                  </p>
                </div>

                <div className="handlekurv-detaljer">
                  <div>
                    <span>Ankomst</span>
                    <strong>{formaterDato(bestilling.ankomst)}</strong>
                  </div>
                  <div>
                    <span>Avreise</span>
                    <strong>{formaterDato(bestilling.avreise)}</strong>
                  </div>
                  <div>
                    <span>Varighet</span>
                    <strong>
                      {bestilling.antallNetter}{" "}
                      {bestilling.antallNetter === 1 ? "natt" : "netter"}
                    </strong>
                  </div>
                </div>

                <div className="handlekurv-kort-bunn">
                  <button
                    className="handlekurv-fjern"
                    onClick={() => fjernFraHandlekurv(index)}
                    aria-label={`Fjern ${bestilling.navn} fra handlekurven`}
                  >
                    Fjern bestilling
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="handlekurv-total">
            <div>
              <span>Totalt for oppholdene</span>
              <small>Pris for alle bestillingene</small>
            </div>
            <strong>{samletPris.toLocaleString("nb-NO")} kr</strong>
          </div>
        </>
      )}
      <Link className="tilbake-hytter" to="/hytter">
        <span aria-hidden="true">←</span>
        Tilbake til alle hytter
      </Link>
    </div>
  );
}

export default Handlekurv;
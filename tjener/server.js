import express from "express";

const app = express();
const port = 3030;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Tjeneren fungerer yohoooo!");
});
const hytter = [
  {
    id: 1,
    navn: "Fjellro",
    lokasjon: "Geilo, Buskerud",
    sengeplasser: 6,
    prisPrNatt: 350
  },
  {
    id: 2,
    navn: "Sjøgløtt",
    lokasjon: "Kragerø, Telemark",
    sengeplasser: 4,
    prisPrNatt: 250
  }
];
app.get("/hytter/:id", (req, res) => {
  const id = Number(req.params.id);
  const hytte = hytter.find((hytte) => hytte.id === id);

  if (!hytte) {
    return res.status(404).json({
      melding: "Finner ikke hytta."
    });
  }

  res.json(hytte);
});
app.post("/hytter", (req, res) => {
  const { navn, lokasjon, sengeplasser, prisPrNatt } = req.body ?? {};

  if (
    typeof navn !== "string" ||
    navn.trim() === "" ||
    typeof lokasjon !== "string" ||
    lokasjon.trim() === "" ||
    !Number.isInteger(sengeplasser) ||
    sengeplasser <= 0 ||
    !Number.isFinite(prisPrNatt) ||
    prisPrNatt < 0
  ) {
    return res.status(400).json({
      melding: "Oppgi navn, lokasjon, et positivt heltall for sengeplasser og en pris som er null eller høyere."
    });
  }

  const nyHytte = {
    id: Math.max(0, ...hytter.map((hytte) => hytte.id)) + 1,
    navn: navn.trim(),
    lokasjon: lokasjon.trim(),
    sengeplasser,
    prisPrNatt
  };

  hytter.push(nyHytte);

  res.status(201).json(nyHytte);
});
app.get("/hytter", (req, res) => {
  res.json(hytter);
});
app.put("/hytter/:id", (req, res) => {
  const id = Number(req.params.id);
  const hytte = hytter.find((hytte) => hytte.id === id);

  if (!hytte) {
    return res.status(404).json({
      melding: "Finner ikke hytta."
    });
  }

  const { navn, lokasjon, sengeplasser, prisPrNatt } = req.body ?? {};

  if (
    typeof navn !== "string" ||
    navn.trim() === "" ||
    typeof lokasjon !== "string" ||
    lokasjon.trim() === "" ||
    !Number.isInteger(sengeplasser) ||
    sengeplasser <= 0 ||
    !Number.isFinite(prisPrNatt) ||
    prisPrNatt < 0
  ) {
    return res.status(400).json({
      melding: "Oppgi gyldig navn, lokasjon, sengeplasser og pris."
    });
  }

  hytte.navn = navn.trim();
  hytte.lokasjon = lokasjon.trim();
  hytte.sengeplasser = sengeplasser;
  hytte.prisPrNatt = prisPrNatt;

  res.json(hytte);
});
app.delete("/hytter/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = hytter.findIndex((hytte) => hytte.id === id);

  if (index === -1) {
    return res.status(404).json({
      melding: "Finner ikke hytta."
    });
  }

  hytter.splice(index, 1);

  res.status(200).json({
    melding: "Hytta er slettet."
  });
});
app.listen(port, () => {
  console.log(`Tjeneren kjører på http://localhost:${port}`);
});
import express from "express";
import pool from "./db.js";
import cors from "cors";

const app = express();
const port = 3030;

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/", (req, res) => {
  res.send("Tjeneren fungerer yohoooo!");
});

app.get("/hytter/:id", async (req, res) => {
    const id = Number(req.params.id);

    try {
        const [rows] = await pool.execute(
            "SELECT * FROM hytter WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                melding: "Finner ikke hytta."
            });
        }

        res.json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            melding: "Databasefeil"
        });
    }
});
app.post("/hytter", async (req, res) => {
  const {
    navn,
    lokasjon,
    sengeplasser,
    prisPrNatt,
    beskrivelse = "",
    image = ""
} = req.body ?? {};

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

  try {
    const [result] = await pool.execute(
        `INSERT INTO hytter
        (navn, lokasjon, sengeplasser, prisPrNatt, beskrivelse, image)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [navn.trim(), lokasjon.trim(), sengeplasser,
         prisPrNatt, beskrivelse, image]
    );

    res.status(201).json({
        id: result.insertId,
        navn: navn.trim(),
        lokasjon: lokasjon.trim(),
        sengeplasser,
        prisPrNatt,
        beskrivelse,
        image
    });

} catch (error) {
    console.error(error);
    res.status(500).json({
        melding: "Databasefeil"
    });
}
});
app.get("/hytter", async (req, res) => {
    try {
        const [rows] = await pool.execute(
            "SELECT * FROM hytter"
        );

        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            melding: "Databasefeil"
        });
    }
});

app.put("/hytter/:id", async (req, res) => {
  const id = Number(req.params.id);
  const {
    navn,
    lokasjon,
    sengeplasser,
    prisPrNatt,
    beskrivelse = null,
    image = null
} = req.body ?? {};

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
try {
    const [result] = await pool.execute(
        `UPDATE hytter
         SET navn = ?,
             lokasjon = ?,
             sengeplasser = ?,
             prisPrNatt = ?,
             beskrivelse = COALESCE(?, beskrivelse),
             image = COALESCE(?, image)
         WHERE id = ?`,
        [navn.trim(), lokasjon.trim(), sengeplasser,
         prisPrNatt, beskrivelse, image, id]
    );

    if (result.affectedRows === 0) {
        return res.status(404).json({
            melding: "Finner ikke hytta."
        });
    }

    const [rows] = await pool.execute(
        "SELECT * FROM hytter WHERE id = ?",
        [id]
    );

    res.json(rows[0]);

} catch (error) {
    console.error(error);
    res.status(500).json({
        melding: "Databasefeil"
    });
}

});
app.delete("/hytter/:id", async(req, res) => {
  const id = Number(req.params.id);
  try {
    const [result] = await pool.execute(
        "DELETE FROM hytter WHERE id = ?",
        [id]
    );

  if (result.affectedRows === 0) {
    return res.status(404).json({
      melding: "Finner ikke hytta."
    });
  }

  res.status(200).json({
    melding: "Hytta er slettet."
  });
}catch (error) {
  console.error(error);
  res.status(500).json({
    melding: "Databasefeil"
  });
}
});
app.listen(port, () => {
  console.log(`Tjeneren kjører på http://localhost:${port}`);
});
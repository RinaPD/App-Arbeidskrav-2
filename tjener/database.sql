CREATE DATABASE hytteutleie
CHARACTER SET utf8mb4;

USE hytteutleie;

CREATE TABLE hytter (
    id INT AUTO_INCREMENT PRIMARY KEY,
    navn VARCHAR(100) NOT NULL,
    lokasjon VARCHAR(150) NOT NULL,
    sengeplasser INT NOT NULL,
    prisPrNatt DECIMAL(10,2) NOT NULL,
    beskrivelse TEXT,
    image VARCHAR(255),
    CHECK (sengeplasser > 0),
    CHECK (prisPrNatt >= 0)
);

USE hytteutleie;

INSERT INTO hytter
(id, navn, lokasjon, sengeplasser, prisPrNatt, beskrivelse, image)
VALUES
(
    1, 'Fjellro', 'Geilo, Buskerud', 6, 350,
    'En koselig tømmerhytte med utsikt over fjellene. Hytta har plass til seks personer og ligger nær både turstier og skiløyper.',
    'Bilder/Fjellro.webp'
),
(
    2, 'Sjøgløtt', 'Kragerø, Telemark', 4, 250,
    'En lys sommerhytte ved sjøen med egen brygge. Her er det gode muligheter for bading, båtturer og rolige dager på terrassen.',
    'Bilder/Sjøgløtt.webp'
),
(
    3, 'Skogtun', 'Trysil, Innlandet', 8, 400,
    'En familievennlig hytte omgitt av skog. Området har fine turmuligheter om sommeren og preparerte langrennsløyper om vinteren.',
    'Bilder/Skogtun.webp'
),
(
    4, 'Nordlys', 'Tromsø, Troms', 4, 300,
    'En moderne hytte med store vinduer og utsikt mot fjorden. På klare vinterkvelder kan nordlyset ofte sees fra området.',
    'Bilder/Nordlys.webp'
),
(
    5, 'Vannkanten', 'Lillehammer, Innlandet', 4, 200,
    'En rolig hytte ved et lite vann. Hytta har kano tilgjengelig og passer godt for fiske, bading og avslappende helger.',
    'Bilder/Vannanten.webp'
),
(
    6, 'Slangen Seter', 'Skåbu, Innlandet', 10, 500,
    'Et mindre hyttemiljø med flere hytter som ligger nær fjelltopper og turstier. Hyttene har moderne fasiliteter og passer godt for både familier og vennegrupper. Til tider holder den tilhørende gården rideleir for de som er interessert i dette.',
    'Bilder/SlangenSeter.webp'
);

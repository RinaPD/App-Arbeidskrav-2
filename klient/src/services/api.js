const BASE_URL = "http://localhost:3030";

export async function hentHytter() {
    const response = await fetch(`${BASE_URL}/hytter`);

    if (!response.ok) {
        throw new Error("Kunne ikke hente hyttene");
    }

    return response.json();
}

export async function hentHytte(id) {
    const response = await fetch(`${BASE_URL}/hytter/${id}`);

    if (!response.ok) {
        throw new Error("Kunne ikke hente hytta");
    }

    return response.json();
}
// File origin: VS1LAB A3

/**
 * Standard-Radius für die Umkreissuche in Kilometern.
 */
const DEFAULT_RADIUS_KM = 10;

/**
 * A class for in-memory-storage of geotags
 *
 * - Das Array ist privat und von außen nicht zugreifbar.
 * - addGeoTag: fügt einen GeoTag hinzu.
 * - removeGeoTag: löscht GeoTags anhand des Namens.
 * - getNearbyGeoTags: alle GeoTags im Umkreis (Radius in km) um eine Position.
 * - searchNearbyGeoTags: wie getNearbyGeoTags, zusätzlich gefiltert nach
 *   einem Suchbegriff (Teiltreffer in Name oder Hashtag, ohne Groß-/Kleinschreibung).
 */
class InMemoryGeoTagStore {
    #geoTags = [];

    addGeoTag(geoTag) {
        this.#geoTags.push(geoTag);
    }

    removeGeoTag(name) {
        this.#geoTags = this.#geoTags.filter(
            (geoTag) => geoTag.name !== name
        );
    }

    getNearbyGeoTags(latitude, longitude, radius = DEFAULT_RADIUS_KM) {
        const lat = parseFloat(latitude);
        const lon = parseFloat(longitude);

        return this.#geoTags.filter((geoTag) =>
            this.#distanceInKm(lat, lon, geoTag.latitude, geoTag.longitude) <= radius
        );
    }

    searchNearbyGeoTags(latitude, longitude, radius = DEFAULT_RADIUS_KM, keyword = '') {
        const searchTerm = (keyword || '').trim().toLowerCase();

        return this.getNearbyGeoTags(latitude, longitude, radius).filter((geoTag) =>
            geoTag.name.toLowerCase().includes(searchTerm) ||
            geoTag.hashtag.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * Entfernung zwischen zwei Koordinaten in Kilometern (Haversine-Formel,
     * berücksichtigt die Erdkrümmung).
     */
    #distanceInKm(latitude1, longitude1, latitude2, longitude2) {
        const earthRadiusKm = 6371;
        const toRadians = (degrees) => (degrees * Math.PI) / 180;

        const dLat = toRadians(latitude2 - latitude1);
        const dLon = toRadians(longitude2 - longitude1);

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(toRadians(latitude1)) *
            Math.cos(toRadians(latitude2)) *
            Math.sin(dLon / 2) ** 2;

        return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
    }
}

module.exports = InMemoryGeoTagStore;
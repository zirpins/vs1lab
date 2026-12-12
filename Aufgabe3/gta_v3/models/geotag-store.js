// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore{

    #geoTags;

    constructor() {
        this.#geoTags = [];
    }

    addGeoTag(geoTag) {
        this.#geoTags.push(geoTag);
    }
    
    removeGeoTag(name) {
        this.#geoTags = this.#geoTags.filter(tag => tag.name !== name);
    }

    getNearbyGeoTags(location, radius) {
        return this.#geoTags.filter(tag => {
            const distance = this.#calculateDistance(location.latitude, location.longitude, tag.latitude, tag.longitude);
            return distance <= radius;
        });

    }

    searchNearbyGeoTags(location, radius, keyword) {
        return this.getNearbyGeoTags(location, radius).filter(tag => {
            const lowerKeyword = keyword.toLowerCase();
            return tag.name.toLowerCase().includes(lowerKeyword);
        });
    }
    
    #calculateDistance(lat1, lon1, lat2, lon2) {
        const radius_of_earth = 6371; 

        const delta_lat = this.#degreesToRadians(lat2 - lat1);
        const delta_lon = this.#degreesToRadians(lon2 - lon1);

        const a = Math.sin(delta_lat / 2) ** 2 +
                  Math.cos(this.#degreesToRadians(lat1)) * Math.cos(this.#degreesToRadians(lat2)) *
                  Math.sin(delta_lon / 2) ** 2;
        const c = 2 * Math.asin(Math.sqrt(a));
        
        return radius_of_earth * c;
    }   

    #degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
}

module.exports = InMemoryGeoTagStore

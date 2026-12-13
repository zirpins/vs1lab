// File origin: VS1LAB A3


/**
 * This script defines the main router of the GeoTag server.
 * It's a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */


/**
 * Define module dependencies.
 */


const express = require('express');
const router = express.Router();


/**
 * The module "geotag" exports a class GeoTagStore.
 * It represents geotags.
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag');


/**
 * The module "geotag-store" exports a class GeoTagStore.
 * It provides an in-memory store for geotag objects.
 */
// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');
const GeoTagExamples = require('../models/geotag-examples');


const geoTagStore = new GeoTagStore();


// Radius (in Grad) für die Nähe-Suche
const SEARCH_RADIUS = 0.01;


GeoTagExamples.tagList.forEach((data) => {
    const geoTag = new GeoTag(data[1], data[2], data[0], data[3]);
    geoTagStore.addGeoTag(geoTag);
});


/**
 * Prüft und wandelt die Koordinaten aus dem Request-Body um.
 * Gibt null zurück, falls sie ungültig sind.
 */
function parseCoordinates(body) {
    const latitude = parseFloat(body.latitude);
    const longitude = parseFloat(body.longitude);


    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
        return null;
    }
    return { latitude, longitude };
}


/**
 * Route '/' for HTTP 'GET' requests.
 * (http://expressjs.com/de/4x/api.html#app.get.method)
 *
 * Requests cary no parameters
 * Rendert die Startseite ohne Geotags.
 * As response, the ejs-template is rendered without geotag objects.
 */


router.get('/', (req, res) => {
    res.render('index', {
        taglist: [],
        latitude: '',
        longitude: ''
    });
});


/**
 * Route '/tagging' for HTTP 'POST' requests.
 * (http://expressjs.com/de/4x/api.html#app.post.method)
 *
 * Requests cary the fields of the tagging form in the body.
 * (http://expressjs.com/de/4x/api.html#req.body)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags
 * by radius around a given location.
 */
router.post('/tagging', (req, res) => {
    // Destructuring indentisch zu:
    // const latitude = req.body.latitude;
    // const longitude = req.body.longitude;
    // ...
    // weil req.body = { latitude: '49.01', longitude: '8.40', search: 'Schloss' };
    // Weniger Wiederholung – req.body. muss nicht viermal getippt werden
    // Auf einen Blick sichtbar, welche Felder aus dem Body erwartet werden
    const { latitude, longitude, name, hashtag } = req.body;


    const geoTag = new GeoTag(latitude, longitude, name, hashtag);
    geoTagStore.addGeoTag(geoTag);


    const taglist = geoTagStore.getNearbyGeoTags(
        geoTag.latitude,
        geoTag.longitude
    );


    res.render('index', {
        taglist,
        latitude: geoTag.latitude,
        longitude: geoTag.longitude
    });
});


/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (http://expressjs.com/de/4x/api.html#app.post.method)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (http://expressjs.com/de/4x/api.html#req.body)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain
 * the term as a part of their names or hashtags.
 * To this end, "GeoTagStore" provides methods to search geotags
 * by radius and keyword.
 */
router.post('/discovery', (req, res) => {
    // hier werden die Variablen namens: latitude, longitude und search erzeugt
    const { latitude, longitude, search } = req.body;

    let taglist;

    if (search && search.trim() !== '') {
        taglist = geoTagStore.searchNearbyGeoTags(
            latitude,
            longitude,
            SEARCH_RADIUS,
            search
        );
    } else {
        taglist = geoTagStore.getNearbyGeoTags(
            latitude,
            longitude
        );
    }

    res.render('index', {
        taglist,
        latitude,
        longitude
    });
});


module.exports = router;

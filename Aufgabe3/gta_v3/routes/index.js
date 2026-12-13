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
 * 
 * TODO: implement the module in the file "../models/geotag.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag');

/**
 * The module "geotag-store" exports a class GeoTagStore. 
 * It provides an in-memory store for geotag objects.
 * 
 * TODO: implement the module in the file "../models/geotag-store.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');
const GeoTagExamples = require('../models/geotag-examples');

//populate the store with example
const geotagStore = new GeoTagStore();
GeoTagExamples.tagList.forEach(tag => {geotagStore.addGeoTag(new GeoTag(tag[0], tag[1], tag[2], tag[3]));});

const SEARCH_RADIUS_KM = 10;

/**
 * Route '/' for HTTP 'GET' requests.
 * (https://expressjs.com/en/4x/api/application/#appget)
 *
 * Requests cary no parameters
 *
 * As response, the ejs-template is rendered without geotag objects.
 */

// TODO: extend the following route example if necessary
router.get('/', (req, res) => {
  res.render('index', { taglist: [], latitude: '', longitude: '', searchterm: '' });
});


/**
 * Route '/tagging' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the tagging form in the body.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags 
 * by radius around a given location.
 */

// TODO: ... your code here ...


router.post('/tagging', (req, res) => {
  const { name, latitude, longitude, hashtag } = req.body;

  geotagStore.addGeoTag(new GeoTag(name, latitude, longitude, hashtag));

  const location = { latitude: parseFloat(latitude), longitude: parseFloat(longitude) };
  const taglist = geotagStore.getNearbyGeoTags(location, SEARCH_RADIUS_KM);

  res.render('index', { taglist, latitude, longitude, searchterm: '' });
});

/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain 
 * the term as a part of their names or hashtags. 
 * To this end, "GeoTagStore" provides methods to search geotags 
 * by radius and keyword.
 */

// TODO: ... your code here ...
router.post('/discovery', (req, res) => {
  const { latitude, longitude, searchterm } = req.body;

  const location = { latitude: parseFloat(latitude), longitude: parseFloat(longitude) };
  const keyword = (searchterm || '').trim();

  const taglist = keyword
    ? geotagStore.searchNearbyGeoTags(location, SEARCH_RADIUS_KM, keyword)
    : geotagStore.getNearbyGeoTags(location, SEARCH_RADIUS_KM);

  res.render('index', { taglist, latitude, longitude, searchterm: keyword });
});

module.exports = router;

const express = require("express");
const tourController = require("../controllers/tourController");
const {protect, restrictTo} = require('../controllers/authenticationController');
const queryParser = require("../utils/queryParser");
// const reviewController = require("../controllers/reviewController");
const reviewRouter = require('../routes/reviewRoutes');

const router = express.Router();

//Create a checkBody middleware
//Check if body contains the name and price property
//If not, send back 400 (bad request)
//Add it to the post handler stack

router.use('/:tourId/reviews', reviewRouter);

router.route('/top-5-tours')
    .get(tourController.aliasTopTours, queryParser, tourController.getAllTours);

router.route('/tour-stats')
    .get(tourController.getTourStats);

router.route('/monthly-plan/:year')
    .get(
        protect,
        restrictTo('admin', 'lead-guide', 'guide'),
        tourController.getMonthlyPlan
    );

router.route('/tours-within/:distance/center/:latlng/unit/:unit')
    .get(tourController.getToursWithin);

router.route('/distances/:latlng/:unit')
    .get(tourController.getDistances);

router.route('/')
    .get(queryParser, tourController.getAllTours)
    .post(protect, restrictTo('admin', 'lead-guide'), tourController.createTour)

router.route('/:id')
    .get(tourController.getTour)
    .patch(
        protect,
        restrictTo('admin', 'lead-guide'),
        tourController.uploadTourImages,
        tourController.resizeTourImages,
        tourController.updateTour)
    .delete(
        protect,
        restrictTo('admin', 'lead-guide'),
        tourController.deleteTour
    );

module.exports = router;
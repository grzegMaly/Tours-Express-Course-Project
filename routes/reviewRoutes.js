const router = require('express').Router({mergeParams: true});

const reviewController = require('../controllers/reviewController');
const authController = require('../controllers/authenticationController');
const queryParser = require("../utils/queryParser");

router.use(authController.protect)
router.route('/')
    .get(queryParser, reviewController.getAllReviews)
    .post(
        authController.restrictTo('user'),
        reviewController.setTourUserId,
        reviewController.createReview);

router.route('/:id')
    .get(reviewController.getReview)
    .patch(authController.restrictTo('user', 'admin'), reviewController.updateReview)
    .delete(authController.restrictTo('user', 'admin'), reviewController.deleteReview);

module.exports = router;
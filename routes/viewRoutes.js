const router = require('express').Router();
const viewController = require('../controllers/viewController');
const authController = require('../controllers/authenticationController');

router.get('/me', authController.protect, viewController.getAccount);

router.use(authController.isLoggedIn);
router.get('/',  viewController.getOverview);
router.get('/tour/:tourSlug', viewController.getTour);
router.get('/login', viewController.getLoginForm);
// router.post('/submit-user-data', authController.protect, viewController.updateUserData)

module.exports = router;
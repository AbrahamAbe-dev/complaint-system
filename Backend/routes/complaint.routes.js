const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');


router.get('/createcomplaint', complaintController.createComplaint)

router.get('/', complaintController.getAllComplaints);

// Router to add complaint info
router.get('/complaint/:id', complaintController.handleGetComplaint)



module.exports = router;

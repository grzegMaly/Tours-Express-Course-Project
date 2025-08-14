const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const APIFeatures = require("../utils/apiFeatures");
const Review = require('../models/reviewModel');

exports.getAll = Model => catchAsync(async (req, res) => {

    const queryInput = {...req.queryObj, ...req.queryOverrides || {}};

    let start = Model.find();
    if (Model === Review) {
        let filter = {};
        if (req.params.tourId) filter = {tour: req.params.tourId}

        start = Review.find(filter)
    }

    const features = new APIFeatures(start, queryInput)
        .filter()
        .sort()
        .limitFields()
        .paginate();
    // const docs = await features.query.explain();
    const docs = await features.query;

    res.status(200)
        .json({
            status: 'success',
            results: docs.length,
            requestedAt: req.requestTime,
            data: {data: docs}
        });
})

exports.getOne = Model => catchAsync(async (req, res, next) => {

    const id = req.params.id;
    const doc = await Model.findById(id);

    if (!doc) {
        return next(new AppError('No Tour found with that ID', 404));
    }

    res.status(200)
        .json({
            status: 'success',
            data: {data: doc}
        });
})

exports.createOne = Model => catchAsync(async (req, res) => {

    const doc = await Model.create(req.body);
    res.status(201).json({
        status: 'success',
        data: {data: doc}
    });
})

exports.updateOne = Model => catchAsync(async (req, res, next) => {

    const options = {
        new: true,
        runValidators: true
    }
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, options);

    if (!doc) {
        return next(new AppError('No Tour found with that ID', 404));
    }

    res.status(200)
        .json({
            status: "success",
            data: {
                data: doc
            }
        });
})

exports.deleteOne = Model => catchAsync(async (req, res, next) => {

    const doc = await Model.findByIdAndDelete(req.params.id, {});

    if (!doc) {
        return next(new AppError('No Tour found with that ID', 404));
    }
    res.status(204)
        .json({
            status: 'success',
            data: null
        })
});
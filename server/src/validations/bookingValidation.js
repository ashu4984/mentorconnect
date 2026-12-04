import Joi from 'joi';

export const bookSessionSchema = Joi.object({
    mentorId: Joi.string().required(),
    startTime: Joi.date().iso().required(),
    topic: Joi.string().required(),
});

export const completeSessionSchema = Joi.object({
    // usually rating or feedback could be here if we check reviewController
});

export const cancelSessionSchema = Joi.object({
    reason: Joi.string().allow('', null).optional(),
});

export const rejectSessionSchema = Joi.object({
    reason: Joi.string().allow('', null).optional(),
});

import Joi from 'joi';

export const completeMentorProfileSchema = Joi.object({
    university: Joi.string().required(),
    program: Joi.string().required(),
    graduationYear: Joi.number().integer().min(1900).max(2100).required(),
    expertise: Joi.array().items(Joi.string()).optional(),
    bio: Joi.string().allow('', null).optional(),
    phone: Joi.string().allow('', null).optional(),
    availability: Joi.array().items(Joi.date().iso()).optional(),
    studentIdProof: Joi.string().allow('', null).optional(),
});

export const updateMentorProfileSchema = Joi.object({
    fullName: Joi.string().optional(),
    phone: Joi.string().allow('', null).optional(),
    bio: Joi.string().allow('', null).optional(),
    photo: Joi.string().allow('', null).optional(),
    expertise: Joi.array().items(Joi.string()).optional(),
});

export const updateAvailabilitySchema = Joi.object({
    availability: Joi.array().items(Joi.date().iso()).required(),
});

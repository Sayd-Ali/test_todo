import { celebrate, Joi, Segments } from 'celebrate';

export const validateCreateTask = celebrate({
    [Segments.BODY]: Joi.object({
        username: Joi.string().required(),
        email: Joi.string().email().required(),
        text: Joi.string().required(),
    }),
});

export const validateUpdateTask = celebrate({
    [Segments.BODY]: Joi.object({
        text: Joi.string().min(1),
        isCompleted: Joi.boolean(),
    }).or('text','isCompleted'),
});

export const validateListQuery = celebrate({
    [Segments.QUERY]: Joi.object({
        sortBy: Joi.string().valid('name','email','status').default('name'),
        order: Joi.string().valid('asc','desc').default('asc'),
        page: Joi.number().integer().min(1).default(1),
        pageSize: Joi.number().integer().min(1).max(100).default(3),
    }),
});

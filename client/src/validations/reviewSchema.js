import * as yup from 'yup';

export const reviewSchema = yup.object({
  stars: yup.number().min(1).max(5).required(),
  text: yup.string().trim().max(500, 'The review can have up to 500 characters.').required('Please write your review.'),
});

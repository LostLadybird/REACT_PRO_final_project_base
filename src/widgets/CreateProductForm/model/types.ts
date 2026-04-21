import { scheme } from './validationScheme';
import * as yup from 'yup';

export type TFormData = yup.InferType<typeof scheme>;

import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as yup from 'yup';
import styled from 'styled-components';

// Пример Formik + Yup: декларативная схема валидации, автогенерация ошибок
// через <ErrorMessage>, resetForm после сабмита.

const products = ['Sweater', 'Keyboard', 'Sofa', 'Freezer'];

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup
    .string()
    .email('Must be a valid email')
    .required('Email is required'),
  product: yup.string().required('Pick a product').oneOf(products),
  rating: yup.number().min(1).max(10).required('Rating 1..10 required'),
  wouldRecommend: yup.boolean(),
});

const initialValues = {
  name: '',
  email: '',
  product: '',
  rating: '',
  wouldRecommend: false,
};

const Row = styled.div`
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
`;

const Err = styled.div`
  color: #ff6b6b;
  font-size: 13px;
  margin-top: 4px;
`;

export default function FormikDemo() {
  const handleSubmit = (values, { resetForm }) => {
    // eslint-disable-next-line no-console
    console.log('Formik submit:', values);
    resetForm();
  };

  return (
    <section>
      <h2>Formik + Yup</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        <Form autoComplete="off" style={{ maxWidth: 420 }}>
          <Row>
            <label htmlFor="name">Full name</label>
            <Field id="name" name="name" type="text" />
            <ErrorMessage name="name" component={Err} />
          </Row>

          <Row>
            <label htmlFor="email">Email</label>
            <Field id="email" name="email" type="email" />
            <ErrorMessage name="email" component={Err} />
          </Row>

          <Row>
            <label htmlFor="product">Product</label>
            <Field id="product" name="product" as="select">
              <option value="">Select...</option>
              {products.map(p => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Field>
            <ErrorMessage name="product" component={Err} />
          </Row>

          <Row>
            <label htmlFor="rating">Rating (1..10)</label>
            <Field id="rating" name="rating" type="number" />
            <ErrorMessage name="rating" component={Err} />
          </Row>

          <Row>
            <label>
              <Field name="wouldRecommend" type="checkbox" /> Would recommend
            </label>
          </Row>

          <button type="submit">Submit</button>
        </Form>
      </Formik>
    </section>
  );
}

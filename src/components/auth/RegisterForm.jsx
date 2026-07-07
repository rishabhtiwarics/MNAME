import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { useDispatch, useSelector } from 'react-redux'
import { registerStart, registerSuccess, registerFailure } from '../../store/authSlice'
import { useNavigate, Link } from 'react-router-dom'

export default function RegisterForm() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  const initialValues = { name: '', email: '', password: '', confirmPassword: '' }
  
  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm Password is required'),
  })

  const handleSubmit = (values, { setSubmitting }) => {
    dispatch(registerStart())
    // Simulate API call
    setTimeout(() => {
      dispatch(registerSuccess({ email: values.email, name: values.name }))
      navigate('/shop')
      setSubmitting(false)
    }, 1000)
  }

  return (
    <div className="auth-form-container">
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form className="auth-form">
            <h2 className="auth-form__title">Create Account</h2>
            <p className="auth-form__subtitle">Join us to discover your signature scent.</p>

            {error && <div className="auth-form__error-alert">{error}</div>}

            <div className="auth-form__group">
              <label htmlFor="name">Full Name</label>
              <Field type="text" name="name" id="name" className="auth-form__input" placeholder="John Doe" />
              <ErrorMessage name="name" component="div" className="auth-form__error" />
            </div>

            <div className="auth-form__group">
              <label htmlFor="email">Email</label>
              <Field type="email" name="email" id="email" className="auth-form__input" placeholder="john@example.com" />
              <ErrorMessage name="email" component="div" className="auth-form__error" />
            </div>

            <div className="auth-form__group">
              <label htmlFor="password">Password</label>
              <Field type="password" name="password" id="password" className="auth-form__input" placeholder="••••••••" />
              <ErrorMessage name="password" component="div" className="auth-form__error" />
            </div>

            <div className="auth-form__group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <Field type="password" name="confirmPassword" id="confirmPassword" className="auth-form__input" placeholder="••••••••" />
              <ErrorMessage name="confirmPassword" component="div" className="auth-form__error" />
            </div>

            <button type="submit" disabled={isSubmitting || loading} className="auth-form__btn">
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>

            <div className="auth-form__footer">
              Already have an account? <Link to="/login" className="auth-form__link">Sign in</Link>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}

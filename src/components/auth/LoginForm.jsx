import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { useDispatch, useSelector } from 'react-redux'
import { loginStart, loginSuccess, loginFailure } from '../../store/authSlice'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginForm() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  const initialValues = { email: '', password: '' }
  
  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Email is required'),
    password: Yup.string().required('Password is required'),
  })

  const handleSubmit = (values, { setSubmitting }) => {
    dispatch(loginStart())
    // Simulate API call
    setTimeout(() => {
      if (values.email === 'test@example.com' && values.password === 'password') {
        dispatch(loginSuccess({ email: values.email, name: 'Test User' }))
        navigate('/shop')
      } else {
        dispatch(loginFailure('Invalid credentials. (Hint: use test@example.com / password)'))
      }
      setSubmitting(false)
    }, 1000)
  }

  return (
    <div className="auth-form-container">
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form className="auth-form">
            <h2 className="auth-form__title">Welcome Back</h2>
            <p className="auth-form__subtitle">Enter your details to access your account.</p>

            {error && <div className="auth-form__error-alert">{error}</div>}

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

            <div className="auth-form__options">
              <Link to="/forgot-password" className="auth-form__link">Forgot Password?</Link>
            </div>

            <button type="submit" disabled={isSubmitting || loading} className="auth-form__btn">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="auth-form__footer">
              Don't have an account? <Link to="/register" className="auth-form__link">Sign up</Link>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}

import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { Link } from 'react-router-dom'

export default function ForgotPasswordForm() {
  const [isSent, setIsSent] = useState(false)

  const initialValues = { email: '' }
  
  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Email is required'),
  })

  const handleSubmit = (values, { setSubmitting }) => {
    // Simulate API call
    setTimeout(() => {
      setIsSent(true)
      setSubmitting(false)
    }, 1000)
  }

  return (
    <div className="auth-form-container">
      {isSent ? (
        <div className="auth-form" style={{ textAlign: 'center' }}>
          <h2 className="auth-form__title">Email Sent</h2>
          <p className="auth-form__subtitle">We've sent a password reset link to your email address.</p>
          <Link to="/login" className="auth-form__btn" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>
            Back to Sign In
          </Link>
        </div>
      ) : (
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form className="auth-form">
              <h2 className="auth-form__title">Reset Password</h2>
              <p className="auth-form__subtitle">Enter your email and we'll send you a reset link.</p>

              <div className="auth-form__group">
                <label htmlFor="email">Email</label>
                <Field type="email" name="email" id="email" className="auth-form__input" placeholder="john@example.com" />
                <ErrorMessage name="email" component="div" className="auth-form__error" />
              </div>

              <button type="submit" disabled={isSubmitting} className="auth-form__btn">
                {isSubmitting ? 'Sending...' : 'Send Reset Link'}
              </button>

              <div className="auth-form__footer">
                Remember your password? <Link to="/login" className="auth-form__link">Sign in</Link>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  )
}

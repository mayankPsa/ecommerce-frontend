import React, { useState } from 'react';
import { useFormik, FormikProvider, Form, Field } from 'formik';
import * as Yup from 'yup';
import FieldInputText from '../../modules/common/FieldInputText'; // Make sure this handles props correctly
import { useDispatch } from 'react-redux';
import { ConfirmResetAction, SendAdminPasswordAction } from '../../redux/features/auth/authActions';
import { useNavigate } from 'react-router-dom';
// import { verifyOtpAPI, savePasswordAPI } from '../../redux/features/auth/authAction'; // Uncomment and adjust paths as needed

const ChangePasswordForm = () => {
    const dispatch: any = useDispatch();
    const [otpStage, setOtpStage] = useState(false);
    const [passwordData, setPasswordData] = useState<any>(null);
    const navigate = useNavigate()
    // Validation schemas
    const passwordValidationSchema = Yup.object().shape({
        password: Yup.string()
            .required('Password is required')
            .min(6, 'Password must be at least 6 characters'),
        confirmPassword: Yup.string()
            .required('Confirm Password is required')
            .oneOf([Yup.ref('password')], 'Passwords must match'),
    });

    const otpValidationSchema = Yup.object().shape({
        otp: Yup.string()
            .required('OTP is required')
            .length(6, 'OTP must be 6 digits'),
    });

    // First form: password setup
    const passwordFormik = useFormik({
        initialValues: {
            password: '',
            confirmPassword: '',
        },
        validationSchema: passwordValidationSchema,
        onSubmit: async (values:any) => {
            dispatch(SendAdminPasswordAction({ email: 'peakup2025@gmail.com' }))
            setPasswordData(values.password);
            setOtpStage(true); // Move to OTP stage
        },
    });

    // Second form: OTP verification
    const otpFormik:any = useFormik({
        initialValues: {
            otp: '',
        },
        validationSchema: otpValidationSchema,
        onSubmit: async (values) => {
            try {
                // Replace below with actual dispatch calls
                await dispatch(ConfirmResetAction({ email: 'peakup2025@gmail.com', password: passwordData, otp: values.otp}));
                const isOtpValid = true; // Dummy for testing

                if (isOtpValid) {
                    // await dispatch(savePasswordAPI({ password: passwordData.password }));
                    setOtpStage(false);
                 
                    passwordFormik.resetForm();
                    otpFormik.resetForm();
                    navigate('/')
                } else {
                    alert('Invalid OTP');
                }
            } catch (err) {
                alert(err)
                console.error(err);
            }
        }
    });

    return (
        <div className="container py-5">
            <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 600 }}>
                <h3 className="mb-4 text-center">Change Password</h3>

                {!otpStage ? (
                    <FormikProvider value={passwordFormik}>
                        <Form onSubmit={passwordFormik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                            <>
                                <div className="mb-3">
                                    <Field name="password" type="password" label="Password" component={FieldInputText} />
                                </div>
                                <div className="mb-3">
                                    <Field name="confirmPassword" type="password" label="Confirm Password" component={FieldInputText} />
                                </div>
                                <div className="text-center">
                                    <button type="submit" className="gradient-primary py-3 w-100">
                                       Submit Password
                                    </button>
                                </div>
                            </>
                        </Form>
                    </FormikProvider>
                ) : (
                    <FormikProvider value={otpFormik}>
                        <Form onSubmit={otpFormik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                            <>
                                <div className="mb-3">
                                    <Field name="otp" type="text" label="Enter OTP" component={FieldInputText} />
                                </div>
                                <div className="text-center">
                                    <button type="submit" className="gradient-primary py-3 w-100" disabled={otpFormik.isSubmitting}>
                                        {otpFormik.isSubmitting ? 'Validating OTP...' : 'Verify OTP'}
                                    </button>
                                </div>
                            </>
                        </Form>
                    </FormikProvider>
                )}
            </div>
        </div>
    );
};

export default ChangePasswordForm;

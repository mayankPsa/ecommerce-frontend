import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ErrorMessage, Field, Form, FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup';
import { REQUIRED } from '../../../_metronic/helpers/crud-helper/consts';
import FieldInputText from '../../modules/common/FieldInputText';
import { createDeliveryOptions, updateDeliveryDetail } from '../../redux/features/deliveryOptions/deliveryAction';
import { useSelector } from 'react-redux';
import BackButton from '../../modules/common/BackButton';
import { capitalizeFirstLetter } from '../../utlis/helper';

const DELIVERY_TYPE_OPTIONS = [
    { label: 'Select delivery type', value: '' },
    { label: 'Express', value: 'Express' },
    { label: 'Standard', value: 'Standard' }
];


const OptionForm = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const { selectedRow } = useSelector((state: any) => state?.deliveryCommonSlice);

    const formInitialValues = {
        serviceFee: (selectedRow?.serviceFee) ? (selectedRow?.serviceFee) : 0,
        deliveryType: (selectedRow?.deliveryType) ? (capitalizeFirstLetter(selectedRow?.deliveryType)) : "",
        duration: (selectedRow?.duration) ? (selectedRow?.duration) : 0,
        additionalTime: (selectedRow?.additionalTime) ? (selectedRow?.additionalTime) : 0,
    };

    const formValidation = Yup.object().shape({
        serviceFee: Yup.number().required(REQUIRED).min(0, "Service fee must be positive"),
        deliveryType: Yup.string().required(REQUIRED),
        duration: Yup.number().required(REQUIRED).min(1, "Duration must be at least 1"),
        additionalTime: Yup.number()
            .nullable()
            .transform((value, originalValue) => (originalValue === "" ? null : value))
            .min(0, "Additional time must be 0 or more")
    });

    const formik = useFormik({
        initialValues: formInitialValues,
        validationSchema: formValidation,
        onSubmit: async (values: any) => {
            try {
                const data = {
                    values: values,
                    navigate: navigate,
                };
                if (selectedRow?._id) {
                    data['id'] = selectedRow?._id;
                    dispatch(updateDeliveryDetail(data));
                } else {
                    dispatch(createDeliveryOptions(data));
                }
            } catch (error) {
                console.error("Submit error:", error);
            }
        }
    });

    const isEqual = (obj1: any, obj2: any): boolean => {
        return JSON.stringify(obj1) === JSON.stringify(obj2);
    };

    const isChanged = !isEqual(formik.values, formik.initialValues);

    return (
        <div className="container py-5">
            <BackButton className="mb-4" />
            <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 600 }}>
                <h3 className="mb-4 text-center">Delivery Type</h3>
                <FormikProvider value={formik}>
                    <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                        <div className="mb-3">
                            <Field name="serviceFee" type="number" label="Service Fee (₱)" component={FieldInputText} />
                        </div>

                        {/* <div className="mb-3">
                            <label className="form-label" htmlFor="deliveryType">Delivery Type</label>
                            <Field
                                as="select"
                                name="deliveryType"
                                className={`form-select ${formik.touched.deliveryType && formik.errors.deliveryType ? 'is-invalid' : ''}`}
                            >
                                {DELIVERY_TYPE_OPTIONS.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </Field>
                            <ErrorMessage name="deliveryType" component="div" className="invalid-feedback" />
                        </div> */}


                        <div className="mb-3">
                            <Field name="deliveryType" type="text" label="Delivery Type" component={FieldInputText} placeholder="Delivery Type" />
                        </div>

                        <div className="mb-3">
                            <Field name="duration" type="number" label="Duration (Days)" component={FieldInputText} placeholder="Duration" />
                        </div>
                        <div className="mb-3">
                            <Field name="additionalTime" type="number" label="Additional Time (Days)" component={FieldInputText} placeholder="Additional Time" />
                        </div>

                        <div className="text-center">
                            <button type="submit" className="gradient-primary py-3 w-100" disabled={formik.isSubmitting || !isChanged}>
                                {formik.isSubmitting ? 'Saving...' : 'Save Delivery Type'}
                            </button>
                        </div>
                    </Form>
                </FormikProvider>
            </div>
        </div>
    );
};

export { OptionForm };

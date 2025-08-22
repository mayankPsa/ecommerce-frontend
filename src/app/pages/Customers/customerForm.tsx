import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createPartnerAccount, FetchDetailById, updateUserDetail } from '../../redux/features/partners/partnerAction';
import { ErrorMessage, Field, Form, FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup';
import {
    EMAIL_ERR,
    emailRegex,
    IMAGE_BASE_URL,
    INVALID_PHONE_NUMBER,
    NAME,
    phoneRegex,
    REQUIRED
} from '../../../_metronic/helpers/crud-helper/consts';
import FieldInputText from '../../modules/common/FieldInputText';
import FieldAddressInput from '../../modules/common/FieldAddressInput';
import BackButton from '../../modules/common/BackButton';

declare global {
    interface Window {
        fileInput: HTMLInputElement | null;
    }
}

const CustomerForm = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const [autocomplete, setAutocomplete] = useState<any>(null);
    const { selectedUser } = useSelector((state: any) => state?.userCommonSlice);
    const [previewImg, setPreviewImg] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    console.log("Selected User:", selectedUser);

    const formInitialValues = {
        email: selectedUser?.email || '',
        firstName: selectedUser?.firstName || '',
        lastName: selectedUser?.lastName || '',
        phone: selectedUser?.phone || '',
        profile: selectedUser?.profile || '',

        // Address from addresses[0]
        addressId: selectedUser?.addresses?.[0]?._id || '',
        address: selectedUser?.addresses?.[0]?.street || '',
        street: selectedUser?.addresses?.[0]?.street || '',
        city: selectedUser?.addresses?.[0]?.city || '',
        state: selectedUser?.addresses?.[0]?.state || '',
        country: selectedUser?.addresses?.[0]?.country || '',
        zipCode: selectedUser?.addresses?.[0]?.zipCode || '',
        addressType: selectedUser?.addresses?.[0]?.addressType || 'home',
        location: selectedUser?.addresses?.[0]?.location || { type: 'Point', coordinates: [0, 0] },
    };

    const formValidation = Yup.object().shape({
        email: Yup.string().matches(emailRegex, EMAIL_ERR).required(REQUIRED),
        firstName: Yup.string().max(30, NAME).required(REQUIRED),
        lastName: Yup.string().max(30, NAME).required(REQUIRED),
        phone: Yup.string().matches(phoneRegex, INVALID_PHONE_NUMBER).required(REQUIRED),
        profile: Yup.mixed().required("Profile picture is required"),
        street: Yup.string().required(REQUIRED),
        city: Yup.string().required(REQUIRED),
        state: Yup.string().required(REQUIRED),
        country: Yup.string().required(REQUIRED),
        zipCode: Yup.string().required(REQUIRED),
        address: Yup.string()
            .required(REQUIRED)
            .test('is-valid-address', 'Please select a valid address from suggestions.', function (value) {
                const { location } = this.parent;
                return Array.isArray(location?.coordinates) &&
                    location.coordinates.length === 2 &&
                    location.coordinates[0] !== 0 &&
                    location.coordinates[1] !== 0;
            }),
    });

    const formik = useFormik({
        initialValues: formInitialValues,
        validationSchema: formValidation,
        onSubmit: async (values: any) => {
            try {
                const formData = new FormData();
                Object.keys(values).forEach((key) => {
                    appendField(formData, key, values[key]);
                });
                let data = {
                    values: formData,
                    navigate: navigate
                };
                if (id) {
                    data['id'] = id;
                    dispatch(updateUserDetail(data));
                } else {
                    dispatch(createPartnerAccount(data));
                }
            } catch (error) {
                console.error("Submit error:", error);
            }
        }
    });

    const appendField = (formData, key, value) => {
        if (key === "profile" && value instanceof File) {
            formData.append("profile", value);
        } else if (typeof value === "object" && value !== null) {
            Object.keys(value).forEach((subKey) => {
                appendField(formData, `${key}[${subKey}]`, value[subKey]);
            });
        } else {
            formData.append(key, value);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            formik.setFieldValue("profile", file);
            setFileName(file.name);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImg(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLoad = (autoCompleteInstance: any) => setAutocomplete(autoCompleteInstance);

    const handlePlaceChanged = () => {
        const place = autocomplete.getPlace();
        const location = place.geometry?.location;
        if (!location || !place.address_components) return;

        const lat = location.lat();
        const lng = location.lng();
        const address = place.formatted_address;

        const obj = {
            type: 'Point',
            coordinates: [lng, lat]
        };

        const addressComponents: any = {};
        place.address_components.forEach((component: any) => {
            const types = component.types;
            if (types.includes('street_number')) addressComponents.street_number = component.long_name;
            if (types.includes('route')) addressComponents.route = component.long_name;
            if (types.includes('locality')) addressComponents.city = component.long_name;
            if (types.includes('administrative_area_level_1')) addressComponents.state = component.long_name;
            if (types.includes('country')) addressComponents.country = component.long_name;
            if (types.includes('postal_code')) addressComponents.zipCode = component.long_name;
        });

        const fullStreet = `${addressComponents.street_number || ''} ${addressComponents.route || place.name || ''}`.trim();

        formik.setFieldValue("location", obj);
        formik.setFieldValue("address", address);
        formik.setFieldValue("street", fullStreet);
        formik.setFieldValue("city", addressComponents.city || '');
        formik.setFieldValue("state", addressComponents.state || '');
        formik.setFieldValue("country", addressComponents.country || '');
        formik.setFieldValue("zipCode", addressComponents.zipCode || '');
    };

    useEffect(() => {
        if (id) dispatch(FetchDetailById({ id }));
    }, [id]);

    useEffect(() => {
        if (selectedUser) {
            formik.setValues({
                ...formInitialValues,
                email: selectedUser?.email || '',
                firstName: selectedUser?.firstName || '',
                lastName: selectedUser?.lastName || '',
                phone: selectedUser?.phone || '',
                profile: selectedUser?.profile || '',

                // from addresses[0]
                addressId: selectedUser?.addresses?.[0]?._id || '',
                address: selectedUser?.addresses?.[0]?.street || '',
                street: selectedUser?.addresses?.[0]?.street || '',
                city: selectedUser?.addresses?.[0]?.city || '',
                state: selectedUser?.addresses?.[0]?.state || '',
                country: selectedUser?.addresses?.[0]?.country || '',
                zipCode: selectedUser?.addresses?.[0]?.zipCode || '',
                addressType: selectedUser?.addresses?.[0]?.addressType || 'home',
                location: selectedUser?.addresses?.[0]?.location || { type: 'Point', coordinates: [0, 0] },
            });

            if (selectedUser?.profile) {
                setPreviewImg(selectedUser.profile);
                setFileName(selectedUser.profile.split('/').pop() || '');
            }
        }
    }, [selectedUser]);

    return (
        <div className="container py-5">
            <BackButton className="mb-4" />
            <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 600 }}>
                <h3 className="mb-4 text-center">Customer Registration</h3>
                <FormikProvider value={formik}>
                <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                        {/* Profile Image */}
                        <div className="mb-3">
                            <label htmlFor="profile" className="form-label fw-semibold">Upload Profile Picture</label>
                            <div className="d-flex align-items-center gap-3">
                                {previewImg && (
                                    <img
                                        src={previewImg}
                                        alt="Preview"
                                        style={{
                                            width: 80,
                                            height: 80,
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            border: '2px solid #eee'
                                        }}
                                    />
                                )}
                                <div style={{ flex: 1, position: 'relative' }}>
                                    <input
                                        id="hiddenFileInput"
                                        name="profile"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        style={{ display: 'none' }}
                                        ref={fileInputRef}
                                    />
                                    <input
                                        type="text"
                                        readOnly
                                        value={fileName || 'No file chosen'}
                                        className="form-control"
                                        onClick={() => fileInputRef.current?.click()}
                                        style={{ cursor: 'pointer' }}
                                    />
                                </div>
                            </div>
                            <ErrorMessage name="profile" component="div" className="text-danger small mt-1" />
                        </div>

                        {/* First & Last Name */}
                        <div className='row'>
                            <div className='col-md-6'>
                                <Field name="firstName" type="text" label="First Name" component={FieldInputText} />
                            </div>
                            <div className='col-md-6'>
                                <Field name="lastName" type="text" label="Last Name" component={FieldInputText} />
                            </div>
                        </div>

                        <div className='row'>
                            <div className='col-md-6'>
                                <Field name="email" type="email" label="Email Address" component={FieldInputText} disabled={!!id} />
                            </div>
                            <div className='col-md-6'>
                                <Field name="phone" type="text" label="Phone Number" component={FieldInputText} />
                            </div>
                        </div>

                        {/* Address */}
                        <div className="row">
                            <div className="col-md-6">
                                <Field name="address" label="Address" placeholder="Search for a place"
                                    component={FieldAddressInput}
                                    handleLoad={handleLoad}
                                    handlePlaceChanged={handlePlaceChanged}
                                />
                            </div>
                            <div className="col-md-6">
                                <Field name="street" type="text" label="Street" component={FieldInputText} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <Field name="city" type="text" label="City" component={FieldInputText} />
                            </div>
                            <div className="col-md-6">
                                <Field name="state" type="text" label="State" component={FieldInputText} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <Field name="country" type="text" label="Country" component={FieldInputText} />
                            </div>
                            <div className="col-md-6">
                                <Field name="zipCode" type="text" label="Zip Code" component={FieldInputText} />
                            </div>
                        </div>

                        <div className="text-center">
                            <button type="submit" className="gradient-primary py-3 w-100" disabled={formik.isSubmitting}>
                                {formik.isSubmitting ? 'Saving...' : 'Save Customer'}
                            </button>
                        </div>
                    </Form>
                </FormikProvider>
            </div>
        </div>
    );
};

export { CustomerForm };

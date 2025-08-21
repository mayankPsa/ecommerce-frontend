import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createPartnerAccount, FetchDetailById, updateUserDetail } from '../../redux/features/partners/partnerAction';
import { ErrorMessage, Field, Form, FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup';
import {
    CLOSING_VALIDATION,
    EMAIL_ERR,
    emailRegex,
    IMAGE_BASE_URL,
    INVALID_PHONE_NUMBER,
    IS_AFTER_OPENING,
    NAME,
    phoneRegex,
    REQUIRED
} from '../../../_metronic/helpers/crud-helper/consts';
import FieldInputText from '../../modules/common/FieldInputText';
import FieldAddressInput from '../../modules/common/FieldAddressInput';
import FieldTimeInput from '../../modules/common/FieldTimeInput';
import BackButton from '../../modules/common/BackButton';
declare global {
    interface Window {
        fileInput: HTMLInputElement | null;
    }
}


const PartnerForm = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const [autocomplete, setAutocomplete] = useState<any>(null);
    const { selectedUser } = useSelector((state: any) => state?.userCommonSlice);
    const [previewImg, setPreviewImg] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const formInitialValues = {
        email: selectedUser?.email || '',
        name: selectedUser?.name || '',
        laundryName: selectedUser?.laundryName || '',
        phoneNumber: selectedUser?.phone || '',
        openingTime: selectedUser?.openingTime || '',
        closingTime: selectedUser?.closingTime || '',
        street: selectedUser?.street || '',
        city: selectedUser?.city || '',
        state: selectedUser?.state || '',
        address: selectedUser?.address || '',
        postalCode: selectedUser?.postalCode || '',
        photos: selectedUser?.photos || [],
        location: selectedUser?.location || { type: 'Point', coordinates: [0, 0] },
    };

    const formValidation = Yup.object().shape({
        email: Yup.string().matches(emailRegex, EMAIL_ERR).required(REQUIRED),
        name: Yup.string().max(30, NAME).required(REQUIRED),
        laundryName: Yup.string().max(30, NAME).required(REQUIRED),
        phoneNumber: Yup.string().matches(phoneRegex, INVALID_PHONE_NUMBER).required(REQUIRED),
        openingTime: Yup.string().required(REQUIRED),
        closingTime: Yup.string()
            .required(REQUIRED)
            .test(IS_AFTER_OPENING, CLOSING_VALIDATION, function (closingTime) {
                const { openingTime } = this.parent;
                if (!openingTime || !closingTime) return true;
                return new Date(`1970-01-01T${closingTime}`) > new Date(`1970-01-01T${openingTime}`);
            }),
        street: Yup.string().required(REQUIRED),
        city: Yup.string().required(REQUIRED),
        state: Yup.string().required(REQUIRED),
        postalCode: Yup.string().required(REQUIRED),
        photos: Yup.mixed().required("Profile picture is required"),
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
                    // userId: id,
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
        if (key === "photos" && Array.isArray(value)) {
            value.forEach((item, index) => {
                if (item instanceof File || item instanceof Blob) {
                    formData.append(`photos`, item);
                } else {
                    appendField(formData, `photos`, item);
                }
            });
        } else if (Array.isArray(value)) {
            value.forEach((item, index) => {
                appendField(formData, `${key}[${index}]`, item);
            });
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
            const fileList = Array.from(files);
            formik.setFieldValue("photos", fileList);
            setFileName(fileList[0].name); // ✅ No TS error

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64Image = reader.result as string;
                setPreviewImg(base64Image);
            };
            reader.readAsDataURL(fileList[0]);
        }
    };


    const handleLoad = (autoCompleteInstance: any) => {
        setAutocomplete(autoCompleteInstance);
    };

    const handlePlaceChanged = () => {
        const place = autocomplete.getPlace();
        const location = place.geometry?.location;
        if (!location || !place.address_components) return;

        const components = place.address_components;
        if (!place || !location || !components) {
            formik.setFieldValue("location", { type: "Point", coordinates: [0, 0] });
            formik.setFieldValue("address", '');
            formik.setFieldError("address", "Please select a valid address from suggestions.");
            return;
        }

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

            if (types.includes('street_number')) {
                addressComponents.street_number = component.long_name;
            }
            if (types.includes('route')) {
                addressComponents.route = component.long_name;
            }
            if (types.includes('locality')) {
                addressComponents.city = component.long_name;
            }
            if (types.includes('sublocality') || types.includes('sublocality_level_1')) {
                addressComponents.city = addressComponents.city || component.long_name;
            }
            if (types.includes('administrative_area_level_2')) {
                addressComponents.city = addressComponents.city || component.long_name;
            }
            if (types.includes('administrative_area_level_1')) {
                addressComponents.state = component.long_name;
            }
            if (types.includes('postal_code')) {
                addressComponents.postalCode = component.long_name;
            }
        });

        const fullStreet = `${addressComponents.street_number || ''} ${addressComponents.route || place.name || ''}`.trim();

        formik.setFieldValue("location", obj);
        formik.setFieldValue("address", address);
        formik.setFieldValue("street", fullStreet);
        formik.setFieldValue("city", addressComponents.city || '');
        formik.setFieldValue("state", addressComponents.state || '');
        formik.setFieldValue("postalCode", addressComponents.postalCode || '');

        if (!addressComponents.postalCode) {
            const geocoder = new google.maps.Geocoder();
            geocoder.geocode({ location: { lat, lng } }, (results: any, status) => {
                if (status === 'OK' && results[0]) {
                    const postalComponent = results[0].address_components.find((c: any) =>
                        c.types.includes('postal_code')
                    );
                    if (postalComponent) {
                        formik.setFieldValue("postalCode", postalComponent.long_name);
                    }
                }
            });
        }
    };

    useEffect(() => {
        if (id) dispatch(FetchDetailById({ id }));
    }, [id]);

    useEffect(() => {
        if (selectedUser) {
            Object.entries(formInitialValues).forEach(([key, defaultVal]) => {
                formik.setFieldValue(key, selectedUser[key] ?? defaultVal);
            });

            if (selectedUser.openingHours) {
                formik.setFieldValue('openingTime', selectedUser.openingHours.start || '');
                formik.setFieldValue('closingTime', selectedUser.openingHours.end || '');
            }

            if (selectedUser?.profilePicture) {
                setPreviewImg(IMAGE_BASE_URL + selectedUser.profilePicture);
                setFileName(selectedUser.profilePicture.split('/').pop() || '');
            }

        }
    }, [selectedUser]);

    return (
        <div className="container py-5">
            <BackButton className="mb-4" />

            <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 600 }}>
                <h3 className="mb-4 text-center">Partner Registration</h3>

                <FormikProvider value={formik}>
                    <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                        <div className="mb-3">
                            <label htmlFor="photos" className="form-label fw-semibold">Upload Profile Picture</label>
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
                                        name="photos"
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
                            <ErrorMessage name="photos" component="div" className="text-danger small mt-1" />
                        </div>
                        <div className='row'>
                            <div className='col-md-6'>
                                <div className="mb-3">
                                    <Field name="name" type="text" label="Full Name" component={FieldInputText} />
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div className="mb-3">
                                    <Field name="email" type="email" label="Email Address" component={FieldInputText} disabled={id ? true : false} />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-md-6'>
                                <div className="mb-3">
                                    <Field name="laundryName" type="text" label="Laundry Name" component={FieldInputText} />
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div className="mb-3">
                                    <Field
                                        name="phoneNumber"
                                        type="text"
                                        label="Phone Number"
                                        component={FieldInputText}
                                    // disabled={id ? true : false}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <Field name="openingTime" label="Opening Time" component={FieldTimeInput} required />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <Field name="closingTime" label="Closing Time" component={FieldTimeInput} required />
                                </div>
                            </div>

                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <Field name="address" label="Address" placeholder="Search for a place"
                                        component={FieldAddressInput}
                                        handleLoad={handleLoad}
                                        handlePlaceChanged={handlePlaceChanged}
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <Field name="street" type="text" label="Street" component={FieldInputText} />
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <Field name="city" type="text" label="City" component={FieldInputText} />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <Field name="state" type="text" label="State" component={FieldInputText} />
                                </div>
                            </div>
                        </div>

                        <div className="mb-3">
                            <Field name="postalCode" type="text" label="Postal Code" component={FieldInputText} />
                        </div>

                        <div className="text-center">
                            <button type="submit" className="gradient-primary py-3 w-100" disabled={formik.isSubmitting}>
                                {formik.isSubmitting ? 'Saving...' : 'Save Partner'}
                            </button>
                        </div>
                    </Form>
                </FormikProvider>
            </div>
        </div>
    );
};

export { PartnerForm };

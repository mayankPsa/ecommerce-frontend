import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, FormikProvider, useFormik, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { IMAGE_BASE_URL, MAX_FILE_SIZE } from '../../../_metronic/helpers/crud-helper/consts';
import { addIcon, FetchDetailById, updateiconDetail } from '../../redux/features/icons/iconsAction';
import BackButton from '../../modules/common/BackButton';

const ServiceIconForm = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const [previewImg, setPreviewImg] = useState<string | null>(null);
    const { selectedIcon } = useSelector((state: any) => state.serviceIconsSlice);

    const formInitialValues = {
        photos: selectedIcon?.imageUrl ? [selectedIcon.imageUrl] : [],
        name: selectedIcon?.name ? selectedIcon?.name : "",
        description: selectedIcon?.description ? selectedIcon?.description : "",
    };

    const formValidation = Yup.object().shape({
        photos: Yup.array()
            .min(1, 'Profile picture is required')
            .test('file-size', 'File must be less than 100KB', (value) => {
                if (!value) return true;
                return value.every((v) =>
                    typeof v === 'string' || (v instanceof File && v.size <= MAX_FILE_SIZE)
                );
            }),
        name: Yup.string().required('Name is required'),
        description: Yup.string()
            .required('Description is required')
            .min(10, 'Description must be at least 10 characters')
            .max(200, 'Description must be at most 200 characters'),
    });

    const formik: any = useFormik({
        initialValues: formInitialValues,
        enableReinitialize: true,
        validationSchema: formValidation,
        onSubmit: async (values: any) => {
            const formData = new FormData();
            appendField(formData, 'photos', values.photos);
            formData.append('name', values.name);
            formData.append('description', values.description);
            const data: any = {
                values: formData,
                navigate,
            };
            if (id) data.id = id;

            id ? dispatch(updateiconDetail(data)) : dispatch(addIcon(data));
        },
    });

    const appendField = (formData: FormData, key: string, value: any) => {
        if (key === 'photos' && Array.isArray(value)) {
            value.forEach((item) => {
                if (item instanceof File || item instanceof Blob) {
                    formData.append('photos', item);
                }
            });
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) {
            formik.setFieldValue('photos', []);
            setPreviewImg(null);
            return;
        }

        const file = files[0];

        // if (file.type !== "image/svg+xml") {
        //     formik.setFieldValue("photos", [file]); // let Yup catch
        //     setPreviewImg(null);
        //     return;
        // }

        if (file.size > MAX_FILE_SIZE) {
            formik.setFieldValue("photos", [file]); // let Yup catch
            setPreviewImg(null);
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            formik.setFieldValue("photos", [file]);
            formik.setFieldError("photos", "");
            setPreviewImg(reader.result as string); // base64 string
        };

        reader.readAsDataURL(file);
    };



    const handleImageChangeOld = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) {
            formik.setFieldValue('photos', []);
            setPreviewImg(null);
            return;
        }

        const fileList = Array.from(files);
        const isAllSvg = fileList.every(file => file.type === "image/svg+xml");

        if (!isAllSvg) {
            formik.setFieldValue("photos", fileList); // allow Yup to catch and show error
            setPreviewImg(null);
            return;
        }

        formik.setFieldValue("photos", fileList);
        formik.setFieldError("photos", "");

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreviewImg(reader.result as string);
        };
        reader.readAsDataURL(fileList[0]);
    };

    useEffect(() => {
        if (id) dispatch(FetchDetailById({ id }));
    }, [id, dispatch]);

    useEffect(() => {
        if (selectedIcon?.imageUrl) {
            setPreviewImg(IMAGE_BASE_URL + selectedIcon.imageUrl);
            formik.setFieldValue("photos", [IMAGE_BASE_URL + selectedIcon.imageUrl]);
        }
    }, [selectedIcon]);

    return (
        <div className="container py-5">
            <BackButton className="mb-4" />
            <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 600 }}>
                <h3 className="mb-4 text-center">Upload Icon</h3>

                <FormikProvider value={formik}>
                    <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                        <div className="mb-3">
                            <label htmlFor="photos" className="form-label fw-semibold">Upload Icon <span className="text-muted">(Max 100KB, 100x100px)</span></label>
                            <div className="d-flex align-items-center gap-3">
                                {previewImg && (
                                    <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                                        <div
                                            style={{
                                                width: '80px',
                                                height: '80px',
                                                borderRadius: '50%',
                                                border: '2px solid #eee',
                                                backgroundColor: '#f1f1f1',
                                                overflow: 'hidden',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <img
                                                src={previewImg}
                                                alt="Preview"
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    borderRadius: '50%',
                                                }}
                                            />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPreviewImg(null);
                                                formik.setFieldValue('photos', []);
                                            }}
                                            style={{
                                                position: 'absolute',
                                                top: '-6px',
                                                right: '-6px',
                                                background: '#fff',
                                                color: '#000',
                                                border: '1px solid #000',
                                                borderRadius: '50%',
                                                width: '20px',
                                                height: '20px',
                                                fontSize: '12px',
                                                lineHeight: '1',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                padding: 0,
                                            }}
                                        >
                                            ×
                                        </button>
                                    </div>
                                )}

                                {/* {previewImg && (
                                    <div className="w-20 h-20 rounded-full border-2 border-gray-200 bg-gray-100 flex items-center justify-center">
                                        <img src={previewImg} alt="SVG" className="w-3/5 h-3/5 object-contain" />
                                    </div>                                  
                                )} */}

                                <input
                                    id="photos"
                                    name="photos"
                                    type="file"
                                    className="form-control"
                                    onChange={handleImageChange}
                                />
                            </div>
                            {formik.errors.photos && (
                                <div className="text-danger small mt-1">{formik.errors.photos}</div>
                            )}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="name" className="form-label fw-semibold">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-control"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.name && formik.errors.name && (
                                <div className="text-danger small mt-1">{formik.errors.name}</div>
                            )}
                        </div>

                        {/* Description */}
                        <div className="mb-3">
                            <label htmlFor="description" className="form-label fw-semibold">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                className="form-control"
                                rows={3}
                                value={formik.values.description}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.description && formik.errors.description && (
                                <div className="text-danger small mt-1">{formik.errors.description}</div>
                            )}
                        </div>

                        <div className="text-center">
                            <button
                                type="submit"
                                className="gradient-primary py-3 w-100"
                                disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
                            >
                                {formik.isSubmitting ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </Form>
                </FormikProvider>
            </div>
        </div>
    );
};

export { ServiceIconForm };

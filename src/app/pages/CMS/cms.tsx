import React, { useEffect, useState } from 'react';
import { FormikProvider, Form, useFormik, Field } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { REQUIRED } from '../../../_metronic/helpers/crud-helper/consts';
import { addPolocies, FetchPolicyData } from '../../redux/features/policies/policiesAction';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const tabList = [
  { key: 'about', label: 'About Us' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms & Conditions' },
];

// Quill toolbar configuration
const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ align: [] }],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ color: [] }, { background: [] }],
    ['link', 'image', 'code-block'],
    ['clean'],
  ],
};

const quillFormats = [
  'header', 'bold', 'italic', 'underline', 'strike',
  'align', 'list', 'bullet', 'color', 'background',
  'link', 'image', 'code-block',
];

// Custom Field component for ReactQuill
const FieldQuillEditor = ({ field, form, label, placeholder }: any) => {
  const { name, value } = field;
  const { setFieldValue, setFieldTouched, touched, errors } = form;

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">{label}</label>
      <ReactQuill
        id={name}
        theme="snow"
        modules={quillModules}
        formats={quillFormats}
        value={value || ''}
        onChange={(content) => setFieldValue(name, content)}
        onBlur={() => setFieldTouched(name, true)}
        placeholder={placeholder}
        style={{ height: '200px' }} // Add this
      />
      {touched[name] && errors[name] && (
        <div className="text-danger mt-2" style={{ fontSize: '0.875rem' }}>{errors[name]}</div>
      )}
    </div>
  );
};

const CMSPage = () => {
  const dispatch: any = useDispatch();
  const navigate = useNavigate();
  const { policyData } = useSelector((state: any) => state?.policyDataSlice);

  const [activeTab, setActiveTab] = useState<string>('about');

  const formInitialValues = {
    about: policyData?.about || '',
    privacy: policyData?.privacy || '',
    terms: policyData?.terms || '',
  };

  const formValidation = Yup.object().shape({
    about: Yup.string().required(REQUIRED),
    privacy: Yup.string().required(REQUIRED),
    terms: Yup.string().required(REQUIRED),
  });

  const formik = useFormik({
    initialValues: formInitialValues,
    enableReinitialize: true,
    validationSchema: formValidation,
    onSubmit: async (values) => {
      try {
        const data = { values, navigate };
        dispatch(addPolocies(data));
      } catch (error) {
        console.error("Submit error:", error);
      }
    }
  });

  const getButtonLabel = () => {
    if (formik.isSubmitting) return 'Saving...';
    if (activeTab === 'about') return 'Save';
    if (activeTab === 'privacy') return 'Save';
    if (activeTab === 'terms') return 'Save';
    return 'Save';
  };

  const isEqual = (obj1: any, obj2: any): boolean => {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
  };

  // After formik
  const isChanged = !isEqual(formik.values, formik.initialValues);

  useEffect(() => {
    dispatch(FetchPolicyData());
  }, [dispatch]);

  return (
    <div className="container py-5">
      <div className="card shadow-sm rounded-4 p-4 pb-5 mx-auto" style={{ maxWidth: 900 }} >
        <h3 className="mb-4 text-center">Content Management</h3>

        <ul className="nav nav-tabs mb-4">
          {tabList.map(tab => (
            <li className="nav-item" key={tab.key}>
              <button
                className={`nav-link ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
                type="button"
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
            {activeTab === 'about' && (
              <Field
                name="about"
                component={FieldQuillEditor}
                label="About Us"
                placeholder="Enter About Us content"
              />
            )}
            {activeTab === 'privacy' && (
              <Field
                name="privacy"
                component={FieldQuillEditor}
                label="Privacy Policy"
                placeholder="Enter Privacy Policy content"
              />
            )}
            {activeTab === 'terms' && (
              <Field
                name="terms"
                component={FieldQuillEditor}
                label="Terms & Conditions"
                placeholder="Enter Terms & Conditions content"
              />
            )}

            <div style={{ position: 'relative', top: "15px", paddingTop: 10 }}>
              <button
                type="submit"
                className="gradient-primary py-3 w-100"
                disabled={formik.isSubmitting || !isChanged}
              >
                {getButtonLabel()}
              </button>
            </div>

          </Form>
        </FormikProvider>
      </div>
    </div>
  );
};

export { CMSPage };

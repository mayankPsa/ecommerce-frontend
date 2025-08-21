import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Field, Form, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import FieldInputText from "../../modules/common/FieldInputText";
import {
  createSettings,
  FetchSettingDetail,
  FetchSettingDetailById,
  updateSetting,
} from "../../redux/features/settings/settingAction";
import { useNavigate, useParams } from "react-router-dom";
import { FetchPartners } from "../../redux/features/partners/partnerAction";
import { FetchCustomers } from "../../redux/features/Customers/customerAction";
import { Fetchcatgories } from "../../redux/features/categories/cateogoriesAction";
import BackButton from "../../modules/common/BackButton";

const Settings = () => {
  const dispatch: any = useDispatch();
  const { id }: any = useParams();
  const navigate = useNavigate()
  const { settingsInfo, selectedRow } = useSelector(
    (state: any) => state?.settingCommonSlice
  );
  const users = useSelector((state: any) => state.userSlice.users);
  const { categories } = useSelector((state: any) => state.categoriesSlice);

  useEffect(() => {
    if (id) dispatch(FetchSettingDetailById({ id }));
    dispatch(FetchPartners({ page: 1, usersPerPage: 1000 }));
    dispatch(Fetchcatgories({ page: 1, usersPerPage: 1000, partnerId: "" }));
  }, [dispatch, id]);

  const initialValues = {
    perBagAmount: selectedRow?.perBagAmount || "",
    perKgAmount: selectedRow?.perKgAmount || "",
    transportationFee: selectedRow?.transportationFee || "",
    partnerId: selectedRow?.partnerId || "",
    serviceId: selectedRow?.serviceId || "",
    type: selectedRow?.type || "regular",
    isPerBagActive: selectedRow?.isPerBagActive ?? true,
    isPerKgActive: selectedRow?.isPerKgActive ?? true,
  };

  const validationSchema = Yup.object().shape({
    perBagAmount: Yup.number()
      .typeError("Per Bag Fee must be a valid number")
      .min(0, "Per Bag Fee must be at least 0")
      .required("Per Bag Fee is required"),
    perKgAmount: Yup.number()
      .typeError("Per Kg Fee must be a valid number")
      .min(0, "Per Kg Fee must be at least 0")
      .required("Per Kg Fee is required"),
    transportationFee: Yup.number().min(0).required("Required"),
    type: Yup.string()
      .oneOf(["default", "regular"])
      .required("Type is required"),
    partnerId: Yup.string().test(
      "partnerId-required-if-regular",
      "Partner is required",
      function (value) {
        const { type } = this.parent;
        if (type === "regular" && !value) return false;
        return true;
      }
    ),
    serviceId: Yup.string().test(
      "serviceId-required-if-regular",
      "Service is required",
      function (value) {
        const { type } = this.parent;
        if (type === "regular" && !value) return false;
        return true;
      }
    ),
  });

  const formik: any = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          perBagAmount: Number(values.perBagAmount),
          perKgAmount: Number(values.perKgAmount),
          transportationFee: Number(values.transportationFee),
          isPerBagActive: values.isPerBagActive,
          isPerKgActive: values.isPerKgActive,
          partnerId: values.type === "default" ? null : values.partnerId || undefined,
          serviceId: values.type === "default" ? null : values.serviceId || undefined,
          id: settingsInfo?._id || id,
          navigate
        };

        if (payload?.id) {
          dispatch(updateSetting(payload));
        } else {
          dispatch(createSettings(payload));
        }
      } catch (err) {
        console.error("Submit failed", err);
      }
    },
  });

  const isEqual = (obj1: any, obj2: any): boolean => {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
  };
  const isChanged = !isEqual(formik.values, formik.initialValues);

  return (
    <div className="container py-5">
      <BackButton className="mb-4" />
      <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 500 }}>
        <h3 className="mb-4 text-center">Service Fees Settings</h3>

        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#212529" }}>Type</label>
              <select
                name="type"
                className="form-select"
                value={formik.values.type}
                onChange={(e) => {
                  const newType = e.target.value;
                  formik.setFieldValue("type", newType);
                  if (newType === "default") {
                    formik.setFieldValue("partnerId", "");
                    formik.setFieldValue("serviceId", "");

                    formik.setErrors((prevErrors) => ({
                      ...prevErrors,
                      partnerId: undefined,
                      serviceId: undefined,
                    }));

                    formik.setTouched((prevTouched) => ({
                      ...prevTouched,
                      partnerId: false,
                      serviceId: false,
                    }));
                  }
                }}
              >
                <option value="default">Default</option>
                <option value="regular">Regular</option>
              </select>
            </div>

            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label fw-bold">Per Bag Fee (₱)</label>
                <div className="d-flex align-items-center gap-2">
                  <span style={{ fontWeight: "500" }}>
                    {formik.values.isPerBagActive ? "Enable" : "Disable"}
                  </span>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="isPerBagActive"
                      id="isPerBagActive"
                      checked={formik.values.isPerBagActive}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        formik.setFieldValue("isPerBagActive", checked);
                        if (!checked) {
                          formik.setFieldValue("isPerKgActive", true); // Disable the other
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
              <Field
                name="perBagAmount"
                type="number"
                label=""
                component={FieldInputText}
                disabled={!formik.values.isPerBagActive}
              />
            </div>

            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label fw-bold">Per Kg Fee (₱)</label>
                <div className="d-flex align-items-center gap-2">
                  <span style={{ fontWeight: "500" }}>
                    {formik.values.isPerKgActive ? "Enable" : "Disable"}
                  </span>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="isPerKgActive"
                      id="isPerKgActive"
                      checked={formik.values.isPerKgActive}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        formik.setFieldValue("isPerKgActive", checked);
                        if (!checked) {
                          formik.setFieldValue("isPerBagActive", true); // Disable the other
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
              <Field
                name="perKgAmount"
                type="number"
                label=""
                component={FieldInputText}
                disabled={!formik.values.isPerKgActive}
              />
            </div>

            <div className="mb-3">
              <Field
                name="transportationFee"
                type="number"
                label="Transportation Fee (Km)"
                component={FieldInputText}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#212529" }}>Select Partner</label>
              <select
                name="partnerId"
                className={`form-select ${formik.touched.partnerId && formik.errors.partnerId ? "is-invalid" : ""}`}
                value={formik.values.partnerId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={formik.values.type === "default"}
              >
                <option value="">-- Select Partner --</option>
                {users?.map((user: any) => (
                  <option key={user._id} value={user._id}>
                    {user.fullName || user.name || user.email}
                  </option>
                ))}
              </select>
              {formik.touched.partnerId && formik.errors.partnerId ? (
                <div className="invalid-feedback">{formik.errors.partnerId}</div>
              ) : null}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#212529" }}>Select Service</label>
              <select
                name="serviceId"
                className={`form-select ${formik.touched.serviceId && formik.errors.serviceId ? "is-invalid" : ""}`}
                value={formik.values.serviceId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={formik.values.type === "default"}
              >
                <option value="">-- Select Service --</option>
                {categories?.map((cat: any) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {formik.touched.serviceId && formik.errors.serviceId ? (
                <div className="invalid-feedback">{formik.errors.serviceId}</div>
              ) : null}
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="gradient-primary py-3 w-100"
                disabled={formik.isSubmitting || !isChanged}
              >
                {formik.isSubmitting ? "Saving..." : "Save Service Fee"}
              </button>
            </div>
          </Form>
        </FormikProvider>
      </div>
    </div>
  );
};

export { Settings };
import { FormikProvider, useFormik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addPeakupTiming } from '../../redux/features/peakupTiming/peakupTiningAction';
import { useNavigate } from 'react-router-dom';
import BackButton from '../../modules/common/BackButton';

const getAmPm = (time: string) => {
  if (!time) return '';
  const [hourStr] = time.split(':');
  const hour = parseInt(hourStr, 10);
  return hour >= 12 ? 'PM' : 'AM';
};

const convertTo12Hour = (time24: string) => {
  if (!time24) return '';
  const [hourStr, minute] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const period = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${hour.toString().padStart(2, '0')}:${minute} ${period}`;
};

const PeakupTimingForm = () => {
  const dispatch: any = useDispatch();
  const navigate: any = useNavigate();

  const validationSchema = Yup.object().shape({
    from: Yup.string().required('Start time is required'),
    to: Yup.string().required('End time is required'),
  });

  const initialValues = {
    from: '',
    to: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      const fromTime = convertTo12Hour(values.from);
      const toTime = convertTo12Hour(values.to);
      const data = {
        from: fromTime,
        to: toTime,
      };

      dispatch(addPeakupTiming({ values: data, navigate }));
    },
  });

  return (
    <div className="container py-5">
      <BackButton className="mb-4" />
      <div className="card shadow-sm rounded-4 p-4 mx-auto" style={{ maxWidth: 600 }}>
        <h3 className="mb-4 text-center">Service Timing</h3>

        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
            <div className="d-flex flex-column gap-4">
              <div>
                <label className="form-label">From (Start Time)</label>
                <div className="d-flex align-items-center gap-2">
                  <Field
                    type="time"
                    name="from"
                    className="form-control"
                    step="900"
                  />
                  <div className="fw-semibold">
                    {getAmPm(formik.values.from)}
                  </div>
                </div>
                <ErrorMessage name="from" component="div" className="text-danger small mt-1" />
              </div>

              <div>
                <label className="form-label">To (End Time)</label>
                <div className="d-flex align-items-center gap-2">
                  <Field
                    type="time"
                    name="to"
                    className="form-control"
                    step="900"
                  />
                  <div className="fw-semibold">
                    {getAmPm(formik.values.to)}
                  </div>
                </div>
                <ErrorMessage name="to" component="div" className="text-danger small mt-1" />
              </div>

              <div className="text-center">
                <button type="submit" className="gradient-primary py-3 w-100">
                  Save Timing
                </button>
              </div>
            </div>
          </Form>
        </FormikProvider>
      </div>
    </div>
  );
};

export { PeakupTimingForm };

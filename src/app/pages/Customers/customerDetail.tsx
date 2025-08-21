import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { FetchDetailById } from "../../redux/features/partners/partnerAction";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaUser,
  FaVenusMars,
  FaIdCard,
  FaCalendarAlt,
  FaArrowLeft
} from "react-icons/fa";
import { IMAGE_BASE_URL } from "../../../_metronic/helpers/crud-helper/consts";
import './style.scss';
import BackButton from "../../modules/common/BackButton";

const UserDetail = () => {
  const dispatch: any = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedUser } = useSelector((state: any) => state.userCommonSlice);

  useEffect(() => {
    if (id) dispatch(FetchDetailById({ id }));
  }, [id]);

  if (!selectedUser) return <div className="text-center py-5">Loading...</div>;

  const {
    firstName,
    lastName,
    name,
    email,
    phone,
    profile,
    gender,
    dob,
    role,
    createdAt,
    updatedAt,
    addresses = [],
  } = selectedUser;

  return (
    <div className="user-detail-page userWrapper partnersWrapper">
      <BackButton className="mb-4" />

      <div className="userWrapperinner">
        {/* Profile Header */}
        <div className="user-header text-center mb-5">
          <div className="profile-img-container">
            <img
              src={
                profile
                  ? `${IMAGE_BASE_URL.replace(/\/?$/, "/")}${profile}`
                  : "https://img.freepik.com/premium-vector/gray-avatar-icon-vector-illustration_276184-163.jpg"
              }
              alt="Profile"
              className="profile-img mb-3"
            />
          </div>
          <h2 className="fw-bold text-capitalize">
            {firstName} {lastName}
          </h2>
          <p className="text-muted">{role}</p>
        </div>

        {/* User Info */}
        <div className="user-info">
          {/* Contact */}
          <Section icon={<FaEnvelope />} title="Contact Information">
            <Info label="Email" value={email} />
            <Info label="Phone" value={phone} />
          </Section>

          {/* Personal Details */}
          <Section icon={<FaUser />} title="Personal Details">
            <Info label="Full Name" value={name} />
            <Info label="Gender" value={gender} />
            <Info label="Date of Birth" value={dob ? new Date(dob).toDateString() : "-"} />
            <Info label="Role" value={role} />
          </Section>

          {/* Addresses */}
          <Section icon={<FaMapMarkerAlt />} title="Addresses">
            {addresses.length > 0 ? (
              addresses.map((addr: any, index: number) => (
                <div key={addr._id || index} className="mb-4 p-3 border rounded bg-light">
                  <h6 className="fw-bold text-primary">Address {index + 1} ({addr.addressType})</h6>
                  <Info label="Street" value={addr.street} />
                  <Info label="City" value={addr.city} />
                  <Info label="State" value={addr.state} />
                  <Info label="Country" value={addr.country} />
                  <Info label="Zip Code" value={addr.zipCode} />
                  <Info
                    label="Coordinates"
                    value={addr.location?.coordinates?.length ? addr.location.coordinates.join(", ") : "-"}
                  />
                </div>
              ))
            ) : (
              <p className="text-muted">No addresses available</p>
            )}
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ icon, title, children }: any) => (
  <ul className="info_wrapper">
    <li>
      <div className="mb-5">
        <h5 className="mb-3 border-bottom pb-2">
          {icon && <span className="me-2 text-primary">{icon}</span>} {title}
        </h5>
        {children}
      </div>
    </li>
  </ul>
);

const Info = ({ icon, label, value }: any) => (
  <div className="d-flex align-items-center mb-2">
    {icon && <span className="me-2 text-primary">{icon}</span>}
    <strong className="me-1">{label}:</strong>{" "}
    <span>{value !== undefined && value !== "" ? value : "-"}</span>
  </div>
);

export { UserDetail };

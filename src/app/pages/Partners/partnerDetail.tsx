import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { FetchDetailById } from "../../redux/features/partners/partnerAction";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaStore,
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
    name,
    email,
    phone,
    profilePicture,
    laundryName,
    openingHours,
    address,
    city,
    state,
    street,
    postalCode,
  } = selectedUser;

  return (
    <div className="user-detail-page userWrapper partnersWrapper">

      <BackButton className="mb-4" />

      <div className="userWrapperinner">

        <div className="user-header text-center mb-5">
          <div className="profile-img-container">
            <img
              src={
                profilePicture
                  ? `${IMAGE_BASE_URL.replace(/\/?$/, "/")}${profilePicture}`
                  : "https://img.freepik.com/premium-vector/gray-avatar-icon-vector-illustration_276184-163.jpg?uid=R8829605&ga=GA1.1.750335795.1748329675&semt=ais_items_boosted&w=740"
              }
              alt="Profile"
              className="profile-img mb-3"
            />
          </div>
          <h2 className="fw-bold text-capitalize">{name}</h2>
          <p className="text-muted">{laundryName}</p>
        </div>

        <div className="user-info">
          <Section icon={<FaEnvelope />} title="Contact Information">
            <Info label="Email" value={email} />
            <Info label="Phone" value={phone} />
          </Section>

          <Section icon={<FaStore />} title="Business Details">
            <Info label="Laundry Name" value={laundryName} />
            <Info
              label="Opening Hours"
              value={`${openingHours?.start} - ${openingHours?.end}`}
            />
          </Section>

          <Section icon={<FaMapMarkerAlt />} title="Address">
            <Info label="Full Address" value={address} />
            <div className="row">
              <div className="col-md-12">
                <Info label="Street" value={street} />
                <Info label="City" value={city} />
              </div>
              <div className="col-md-12">
                <Info label="State" value={state} />
                <Info label="Postal Code" value={postalCode} />
              </div>
            </div>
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
        <h5 className="mb-3 border-bottom pb-2">{icon && <span className="me-2 text-primary">{icon}</span>} {title}</h5>
        {children}
      </div>
    </li>
  </ul>
);

const Info = ({ icon, label, value }: any) => (
  <div className="d-flex align-items-center mb-2">
    {icon && <span className="me-2 text-primary">{icon}</span>}
    <strong className="me-1">{label}:</strong> <span>{value}</span>
  </div>
);

export { UserDetail };

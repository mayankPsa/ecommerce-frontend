import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaStore,
} from "react-icons/fa";
import { IMAGE_BASE_URL } from "../../../_metronic/helpers/crud-helper/consts";
import './style.scss';
import { FetchDetailById } from "../../redux/features/orders/orderAction";
import { capitalizeFirstLetter } from "../../../_metronic/helpers";
import BackButton from "../../modules/common/BackButton";

const Card = ({ title, icon, children }: any) => (
  <div className="info-section p-4 rounded bg-white border shadow-sm mb-4">
    <h5 className="mb-3 border-bottom pb-2 fw-bold d-flex align-items-center">
      {icon && <span className="me-2 text-primary">{icon}</span>}
      {title}
    </h5>
    {children}
  </div>
);


const OrderDetail = () => {
  const dispatch: any = useDispatch();
  const { id } = useParams();
  const { selectedOrder } = useSelector((state: any) => state.ordersSlice);

  useEffect(() => {
    if (id) dispatch(FetchDetailById({ id }));
  }, [id]);

  if (!selectedOrder) return <div className="text-center py-5">Loading...</div>;

  const {
    orderId,
    _id,
    pickupTime,
    deliveryTime,
    paymentType,
    instructions,
    status,
    amount,
    services,
    deliveryOptions,
    partner,
    customer,
    customerAddresses,
    deliveryDate,
    deliveryAddresses,
    transportation,
    netAmount
  } = selectedOrder;

  const addressInfo = customerAddresses?.[0] || {};
  const deliveryAddressInfo = deliveryAddresses?.[0] || {};

  return (
    <div className="user-detail-page userWrapper container py-5">
      <BackButton className="mb-4" />

      {/* Order Summary */}
      <div className="order-summary mb-5 p-4 rounded shadow-sm bg-white border">
        <h4 className="mb-4 fw-bold border-bottom pb-2">Order Summary</h4>
        <div className="row gy-3">
          <div className="col-md-4">
            <SummaryItem label="Order ID" value={orderId} />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Status" value={status} />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Amount" value={(amount > 0) ? `(₱)${amount.toFixed(2)}` : amount} />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Payment Type" value={paymentType ? (capitalizeFirstLetter(paymentType)) : "N/A"} />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Pickup Time" value={pickupTime || "N/A"} />
          </div>
          <div className="col-md-4">
            <SummaryItem
              label="Delivery Date"
              value={deliveryDate ? new Date(deliveryDate).toLocaleDateString() : "N/A"}
            />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Delivery Time" value={deliveryTime || "N/A"} />
          </div>
        </div>
      </div>

      {/* Billing Summary */}
      <div className="order-summary mb-5 p-4 rounded shadow-sm bg-white border">
        <h4 className="mb-4 fw-bold border-bottom pb-2">Billing Summary</h4>
        <div className="row gy-3">
          <div className="col-md-4"> 
            <SummaryItem label="Sub Total" value={`₱${netAmount?.toFixed(2) || '0.00'}`} />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Transportation Fees" value={`₱${transportation?.toFixed(2) || '0.00'}`} />
          </div>
          <div className="col-md-4">
            <SummaryItem label="Total Amount" value={`₱${amount?.toFixed(2) || '0.00'}`} />
          </div>
        </div>
      </div>


      {/* Customer Detail Card (Profile + Contact + Address) */}
      <div className="info-section p-4 rounded bg-white border shadow-sm mb-5">
        <h5 className="mb-3 border-bottom pb-2 fw-bold">
          Customer Details
        </h5>
        <div className="d-flex align-items-center mb-3">
          <img
            src={
              customer?.profilePicture
                ? `${IMAGE_BASE_URL.replace(/\/?$/, "/")}${customer?.profilePicture}`
                : "https://img.freepik.com/premium-vector/gray-avatar-icon-vector-illustration_276184-163.jpg?uid=R8829605&ga=GA1.1.750335795.1748329675&semt=ais_items_boosted&w=740"
            }
            alt="Profile"
            className="rounded-circle me-3"
            width={100}
            height={100}
          />
          <div>
            <h5 className="fw-bold mb-0 text-capitalize">{customer?.name}</h5>
            <p className="text-muted mb-0">{partner?.laundryName}</p>
          </div>
        </div>
        <div className="row gy-2">
          <div className="col-sm-6">
            <Info icon={<FaEnvelope />} label="Email" value={customer?.email || "N/A"} />
          </div>
          <div className="col-sm-6">
            <Info icon={<FaPhoneAlt />} label="Phone" value={customer?.phone || "N/A"} />
          </div>
          <div className="col-sm-6">
            <Info label="Street" value={addressInfo?.street || "N/A"} />
          </div>
          <div className="col-sm-6">
            <Info label="City" value={addressInfo?.city || "N/A"} />
          </div>
          <div className="col-sm-6">
            <Info label="State" value={addressInfo?.state || "N/A"} />
          </div>
          {/* <div className="col-sm-6">
            <Info label="Postal Code" value={addressInfo?.zipCode || "N/A"} />
          </div> */}
          <div className="col-sm-6">
            <Info label="Address Type" value={addressInfo?.addressType || "N/A"} />
          </div>
        </div>
      </div>

      {/* Info Sections */}
      <div className="row gy-4">

        <div className="col-md-6">
          <Section icon={<FaStore />} title="Services">
            {services?.map((service: any, idx: number) => (
              <div key={`${service.serviceId}-${idx}`} className="mb-3">
                <Info label="Service name" value={service.serviceName} />
                <Info label="Amount" value={`${service.amount.toFixed(2)} ${service.type}`} />
              </div>
            ))}
          </Section>
        </div>

        {deliveryOptions && (
          <div className="col-md-6">
            <Section icon={<FaClock />} title="Delivery Info">
              <Info label="Delivery Type" value={capitalizeFirstLetter(deliveryOptions?.deliveryType) || "N/A"} />
              <Info label="Service Fee" value={`₱${deliveryOptions?.serviceFee?.toFixed(2) || "0.00"}`} />
              <Info label="Duration" value={`${deliveryOptions?.duration} days${deliveryOptions?.duration > 1 ? 's' : ''}`} />
              {deliveryOptions?.additionalTime !== undefined && (
                <Info label="Additional Time" value={`${deliveryOptions?.additionalTime} days${deliveryOptions?.additionalTime > 1 ? 's' : ''}`} />
              )}
            </Section>
          </div>
        )}

        {addressInfo && (
          <div className="col-md-6">
            <Section icon={<FaMapMarkerAlt />} title="Pick Up Address">
              <Info label="Street" value={addressInfo?.street || "N/A"} />
              <Info label="City" value={addressInfo?.city || "N/A"} />
              <Info label="State" value={addressInfo?.state || "N/A"} />
              <Info label="Country" value={addressInfo?.country || "N/A"} />
              <Info label="Address Type" value={addressInfo?.addressType || "N/A"} />
            </Section>
          </div>
        )}

        {deliveryAddressInfo && (
          <div className="col-md-6">
            <Section icon={<FaMapMarkerAlt />} title="Delivery Address">
              <Info label="Street" value={deliveryAddressInfo?.street || "N/A"} />
              <Info label="City" value={deliveryAddressInfo?.city || "N/A"} />
              <Info label="State" value={deliveryAddressInfo?.state || "N/A"} />
              <Info label="Country" value={deliveryAddressInfo?.country || "N/A"} />
              <Info label="Address Type" value={deliveryAddressInfo?.addressType || "N/A"} />
            </Section>
          </div>
        )}


        {/* Order Info */}
        <div className="col-md-6">
          <Section icon={<FaClock />} title="Order Info">
            <Info label="Pickup Time" value={pickupTime || "N/A"} />
            <Info label="Payment Type" value={paymentType ? capitalizeFirstLetter(paymentType) : "N/A"} />
            <Info label="Instructions" value={instructions || "N/A"} />
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ icon, title, children }: any) => (
  <div className="info-section p-4 rounded bg-white border shadow-sm">
    <h5 className="mb-3 border-bottom pb-2 fw-bold">
      {icon && <span className="me-2 text-primary">{icon}</span>}
      {title}
    </h5>
    {children}
  </div>
);

const Info = ({ icon, label, value }: any) => (
  <div className="d-flex align-items-center mb-1">
    {icon && <span className="me-2 text-primary">{icon}</span>}
    <strong className="me-1">{label}:</strong>{" "}
    <span className={(label !== "Email") ? "capitalize-first" : ""}>{value}</span>
  </div>
);

const SummaryItem = ({ label, value }: { label: string; value: string }) => (
  <div className="d-flex flex-column">
    <span className="text-muted small mb-1">{label}</span>
    <span className="fw-semibold">{value}</span>
  </div>
);

export { OrderDetail };

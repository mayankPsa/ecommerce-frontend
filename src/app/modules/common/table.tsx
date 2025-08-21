import React, { useState, useMemo, useEffect } from "react";
import DataTable from "react-data-table-component";
import moment from "moment";
import { FaInfoCircle, FaEdit, FaRegCommentDots } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { IMAGE_BASE_URL, orderStatuses } from '../../../_metronic/helpers/crud-helper/consts';
import { toAbsoluteUrl, EDIT } from "../../../_metronic/helpers";
import { updatePartnerStatus } from "../../redux/features/partners/partnerAction";
import { useDispatch } from "react-redux";
import { updateCategoryStatus } from "../../redux/features/categories/cateogoriesAction";
import { setEmptyList } from "../../redux/features/categories/categoriesSlice";
import { readOrderStatus, updateOrderStatus } from "../../redux/features/orders/orderAction";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { socket } from "../../utlis/socketInstance";

const SharedTable = ({ headers, data, renderActions, getDetail, editDetail }) => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dateField, setDateField] = useState("createdAt");
  const dispatch: any = useDispatch();
  const navigate = useNavigate();
  const noSortHeaders = ["View", "Chat", "photo", "Image", "Message", "Note", "instructions", "Status"];

  const getHeaderPath = (header, pathname) => {
    switch (header) {
      case "Status":
        if (pathname.includes("/customers")) return "isBlocked";
        return "status";
      case "Partner":
        if (pathname.includes("/services")) return "partnerId.name";
        return "partner.name";
      case "Order ID":
      case "Order Number":
        return "order.orderId";
      case "Customer":
        return "customer.name";
      case "Pickup Date":
        return "order.pickupDate";
      case "Delivery Date":
        return "order.deliveryDate";
      case "Payment Method":
        return "order.paymentType";
      case "Transaction Date":
        return "CreatedAt";
      case "Delivery Option":
      // case "delivery Option":
        return "deliveryOptions.deliveryType";
      case "Service Fee":
      case "Additional Time":
      case "Receiver":
        return "recevierId.name";
      case "Sender":
        return "senderId.name";
      case "photo":
      case "Image":
      case "Name":
      case "Phone":
      case "Email":
      case "gender":
      case "Customer Adresses":
      case "Date Of Birth":
      case "Date Of Registration":
      case "Amount":
      case "View":
      case "Transaction Number":
      case "Pickup Time":
      case "Service Name":
      case "Sub Title":
      case "Per Bag Fee":
      case "Per Kg Fee":
      case "Transportation Fee":
      case "Type":
        return headerToStaticPathMap[header];
      default:
        return header;
    }
  };

  function getOrderChat(row) {
    // dispatch(readOrderStatus({id:row._id}))
    navigate(`chat/${row._id}`);
  }

  const headerToStaticPathMap = {
    "Amount": "amount",
    "View": "View",
    "Transaction Number": "transactionId",
    "Transaction Date": "createdAt",
    "photo": "photo",
    "Service Name": "name",
    "Sub Title": "subTitle",
    "Image": "profilePicture",
    "Name": "Name",
    "Phone": "Phone",
    "Email": "Email",
    "gender": "gender",
    "Customer Adresses": "formattedAddress",
    "Date Of Birth": "dob",
    "Date Of Registration": "createdAt",
    "Pickup Time": "pickupTime",
    "Per Bag Fee": "perBagAmount",
    "Per Kg Fee": "perKgAmount",
    "Transportation Fee": "transportationFee",
    "Type": "type",
    "Additional Time": "additionalTime",
    "Service Fee": "serviceFee"
  };

  const headerMap = {
    "Order Number": "order.orderId",
    "Customer": "customer.name",
    "Amount": "amount",
    "Pickup Date": "order.pickupDate",
    "Pickup Time": "pickupTime",
    "Delivery Date": "order.deliveryDate",
    "Partner": "partner.name",
    "delivery Option": "deliveryOptions.deliveryType",
    "View": "View",
  };

  const formatDate = (value) => {
    try {
      if (moment(value).isValid()) {
        const formatStr = location.pathname === "/notifications" ? "MMM DD, YYYY hh:mm A" : "MMM DD, YYYY";
        return moment(value).format(formatStr);
      }
      return value;
    } catch {
      return value;
    }
  };

  function capitalizeFirstLetter(str) {
    if (typeof str !== 'string' || !str.length) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const getPartnerCategories = (row: any) => {
    dispatch(setEmptyList());
    navigate(`/categories/${row._id}`);
  };

  const getCellContent = (row, header) => {
    let orderStatus = row?.status || "";
    switch (header) {
      case "Chat":
        /* 1️⃣  If the order is expired, show a disabled icon */
        if (row?.isExpired || row?.isCancelledByCustomer || (orderStatus === "Pending")) {
          return (
            <FaRegCommentDots
              size={20}
              color="#b5b5b5"                    // greyed out
              style={{ cursor: "not-allowed", opacity: 0.5 }}
              title="Chat disabled (order expired)"
            />
          );
        }

        /* 2️⃣  Normal, clickable chat icon with unread badge */
        return (
          <div style={{ position: "relative", display: "inline-block" }}>
            <FaRegCommentDots
              size={20}
              style={{ cursor: "pointer" }}
              onClick={() => getOrderChat(row)}
            />

            {row.unreadCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  minWidth: 16,
                  height: 16,
                  padding: "0 4px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(90deg, rgb(106, 133, 241) 0%, rgb(66, 227, 227) 100%)",
                  color: "#fff",
                  fontSize: "0.65rem",
                  lineHeight: "16px",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                {row.unreadCount}
              </span>
            )}
          </div>
        );
      case "View":
        return <FaInfoCircle size={20} style={{ cursor: "pointer" }} onClick={() => getDetail(row)} />;
      case "Services":
        return <FaInfoCircle size={20} style={{ cursor: "pointer" }} onClick={() => getPartnerCategories(row)} />;
      case "Image":
        return (
          <img
            src={
              row.profilePicture
                ? `${IMAGE_BASE_URL}${row.profilePicture}`
                : toAbsoluteUrl("/media/svg/humans/custom-1.svg")
            }
            alt="User"
            className="rounded-circle border shadow-sm"
            style={{ width: "50px", height: "50px", objectFit: "cover" }}
          />
        );
      case "photo":
        return (
          <img
            src={
              row.photo
                ? `${IMAGE_BASE_URL}${row.photo}`
                : toAbsoluteUrl("/media/svg/humans/custom-1.svg")
            }
            alt="User"
            className="rounded-circle border shadow-sm"
            style={{ width: "50px", height: "50px", objectFit: "cover" }}
          />
        );
      case "Message":
        const text = row?.message?.body || row?.message;
        const truncatedMessage = text?.length > 30
          ? `${text.substring(0, 30)}...`
          : text;
        return text ? (
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tooltip-note-${row._id}`}>{text}</Tooltip>}
          >
            <span
              style={{
                cursor: "pointer",
                display: "inline-block",
                maxWidth: "200px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                verticalAlign: "middle"
              }}
            >
              {truncatedMessage}
            </span>
          </OverlayTrigger>
        ) : "--";
      case "Edit":
        return <FaEdit size={20} onClick={() => editDetail(row)} />;
      case "Date Of Registration":
        return formatDate(row?.createdAt);
      case "Date Of Birth":
        return formatDate(row?.dob) || "--";
      case "Date & Time":
        return formatDate(row?.createdAt) || "--";
      case "Customer Adresses":
        const addressText = row?.formattedAddress;
        const truncatedAddress =
          addressText?.length > 30 ? `${addressText.substring(0, 30)}...` : addressText;
        return addressText ? (
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tooltip-address-${row._id}`}>{addressText}</Tooltip>}
          >
            <span
              style={{
                cursor: "pointer",
                display: "inline-block",
                maxWidth: "200px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {truncatedAddress}
            </span>
          </OverlayTrigger>
        ) : "--";
      case "Partner":
        return capitalizeFirstLetter(row?.recevierId?.name) || capitalizeFirstLetter(row?.partner?.name) || capitalizeFirstLetter(row?.partnerId?.name) || "--";
      case "Order ID":
        return row?.orderId || "--";
      case "Amount":
        return row?.amount !== undefined
          ? row.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "--";
      case "Service Fee":
        return row?.serviceFee !== undefined
          ? row.serviceFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "--";
      case "days":
        return row?.duration ?? "--";
      case "Order":
        return row?.orderId ?? "--";
      case "Order Number":
        return row?.order?.orderId;
      case "Transaction Number":
        return row?.transactionId || "--";
      case "Transaction Date":
        return formatDate(row?.createdAt) || "--";
      case "Payment Method":
        return capitalizeFirstLetter(row?.order?.paymentType) || "--";
      case "Additional Time":
        return row?.additionalTime ?? "--";
      case "Sub Title":
        return capitalizeFirstLetter(row?.subTitle) ?? "--";
      case "Service Name":
        const path = window.location?.pathname;
        if (path.includes("/settings")) {
          return capitalizeFirstLetter(row?.service?.name) ?? "--";
        } else if (path.includes("/categories")) {
          return capitalizeFirstLetter(row?.name) ?? "--";
        } else {
          return capitalizeFirstLetter(row?.service?.name) ?? capitalizeFirstLetter(row?.name) ?? "--";
        }
      case "Delivery Option":
        return capitalizeFirstLetter(row?.deliveryOptions?.deliveryType) ?? "--";
      case "instructions":
        const shortText = row?.instructions?.length > 30
          ? `${row.instructions.substring(0, 30)}...`
          : row?.instructions;
        return row?.instructions ? (
          <span
            title={row.instructions}
            style={{ cursor: "pointer" }}
          >
            {shortText}
          </span>
        ) : "--";
      case "Service Amount":
        return row?.deliveryOptions?.serviceFee !== undefined
          ? row.deliveryOptions.serviceFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "--";
      case "Payment Type":
        return capitalizeFirstLetter(row?.paymentType) ?? "--";
      case "Delivery Date":
        return formatDate(row?.deliveryDate);
      case "Delivery Time":
        return row?.deliveryTime ?? "--";
      case "Delivery Type":
        return capitalizeFirstLetter(row?.deliveryType) ?? "--";
      case "Pickup Date":
        return formatDate(row?.pickupDate);
      case "Pickup Time":
        return row?.pickupTime ?? "--";
      case "Per Bag Fee":
        return row?.perBagAmount !== undefined
          ? row.perBagAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "--";
      case "Per Kg Fee":
        return row?.perKgAmount !== undefined
          ? row.perKgAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "--";
      case "Transportation Fee":
        return row?.transportationFee !== undefined
          ? row.transportationFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "--";
      case "Type":
        return row?.type ? capitalizeFirstLetter(row?.type) : "--";
      case "Partner Name":
        return capitalizeFirstLetter(row?.parnter?.name) ?? "--";
      case "Name":
        return capitalizeFirstLetter(row?.name) ?? "--";
      case "Message":
        const messageText = row?.message;
        const truncatedText = messageText?.length > 30
          ? `${messageText.substring(0, 30)}...`
          : messageText;
        return messageText ? (
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tooltip-${row._id}`}>{messageText}</Tooltip>}
          >
            <span
              style={{
                cursor: "pointer",
                display: "inline-block",
                maxWidth: "200px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                verticalAlign: "middle"
              }}
            >
              {truncatedText}
            </span>
          </OverlayTrigger>
        ) : "--";
      case "Note":
        const noteText = row?.note;
        const truncatedNote = noteText?.length > 30
          ? `${noteText.substring(0, 30)}...`
          : noteText;
        return noteText ? (
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tooltip-note-${row._id}`}>{noteText}</Tooltip>}
          >
            <span
              style={{
                cursor: "pointer",
                display: "inline-block",
                maxWidth: "200px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                verticalAlign: "middle"
              }}
            >
              {truncatedNote}
            </span>
          </OverlayTrigger>
        ) : "--";
      case "Customer":
        return capitalizeFirstLetter(row?.senderId?.name) || capitalizeFirstLetter(row?.customer?.name) || "--";
      case "Receiver":
        return capitalizeFirstLetter(row?.recevierId?.name) || capitalizeFirstLetter(row?.recevierId?.name) || "--";
      case "Sender":
        return capitalizeFirstLetter(row?.senderId?.name) || capitalizeFirstLetter(row?.senderId?.name) || "--";
      case "Current Status":
        return (
          <span
            className={row?.status === "Completed" ? `bg-warning badge px-3 py-2 fw-bold bg-success` : `badge px-3 py-2 fw-bold bg-success`}
            style={{ fontSize: '0.85rem', minWidth: '120px', textAlign: 'center' }}
          >
            {row?.status ?? "--"}
          </span>
        );
      case "Status":
        const currentPath = window.location?.pathname;
        if (currentPath.includes("/customers")) {
          return (
            <span
              className={`badge px-3 py-2 fw-bold ${row?.isBlocked ? 'bg-danger' : 'bg-success'}`}
              style={{ fontSize: '0.85rem' }}
            >
              {row?.isBlocked ? 'Blocked' : 'Active'}
            </span>
          );
        }
        return (
          <span className="badge bg-primary p-2">{row?.status ?? "--"}</span>
        );
      case "Start Time":
        return row?.from ?? "--";
      case "End Time":
        return row?.to ?? "--";
      default:
        const val = row[header];
        return moment(val).isValid() ? formatDate(val) : val ?? "--";
    }
  };

  const getNestedValue = (obj, path) => {
    return path?.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  };

  const handleSort = (header) => {
    const path = getHeaderPath(header, location.pathname);
    return (a, b) => {
      const aValue = getNestedValue(a, path);
      const bValue = getNestedValue(b, path);

      if (moment(aValue).isValid() && moment(bValue).isValid()) {
        return moment(aValue).isBefore(moment(bValue)) ? -1 : 1;
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return aValue - bValue;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return aValue.localeCompare(bValue);
      }

      return 0;
    };
  };

  const columns = headers.map((header) => {
    const isSortable = !noSortHeaders.includes(header);

    return {
      name: header,
      selector: (row) =>
        getNestedValue(row, getHeaderPath(header, location.pathname)),
      cell: (row) => getCellContent(row, header),
      sortable: isSortable,
      sortFunction: isSortable ? handleSort(header) : undefined,
      wrap: true,
    };
  });

  if (location.pathname === "/orders" || location.pathname === "/deliveryoptions" || location.pathname === "/categories" || location.pathname === "/peakupTiming" || location.pathname === "/settings") {
    columns.push({
      name: ((location.pathname === "/orders")) ? "Status" : "Actions",
      cell: (row) => {
        const paymentType = row?.paymentType?.toLowerCase();
        if (location.pathname === "/categories") {
          const currentStatus = row.status?.toLowerCase() === "active" ? "Active" : "InActive";
          const isDisabled = location.pathname === "/categories" && currentStatus === "Active";
          return (
            <select
              className={`form-select form-select-sm w-auto text-white
${currentStatus === "Active"
                  ? isDisabled
                    ? "bg-secondary border-0 opacity-75 cursor-not-allowed"
                    : "bg-success"
                  : "bg-danger"
                }`}
              value={currentStatus}
              onChange={(e) => {
                const newStatus = e.target.value;
                let data = {
                  status: newStatus,
                  id: row._id
                }
                if (location.pathname === "/partners") {
                  dispatch(updatePartnerStatus(data));
                }
                if (location.pathname === "/categories") {
                  dispatch(updateCategoryStatus(data))
                }
              }}
            >
              <option value="Active">Active</option>
              <option value="InActive">InActive</option>
            </select>
          );
        } else if (location.pathname === "/orders") {
          const currentStatus = row.status || "Pending";
          const isExpiredStatus = row.isExpired;
          const isCancelledByCustomerStatus = row.isCancelledByCustomer;
          // Debug: Log current status to verify
          if (row.status === "Completed") {
            return (
              <span
                className={`badge px-3 py-2 fw-bold bg-success`}
                style={{ fontSize: '0.85rem', minWidth: '135px', textAlign: 'center' }}
              >
                {row?.status ?? "--"}
              </span>
            );
          } else {
            if (isExpiredStatus) {
              return (
                <span
                  className={`badge px-3 py-2 fw-bold bg-danger`}
                  style={{ fontSize: '0.85rem', minWidth: '135px', textAlign: 'center' }}
                >
                  Expired
                </span>
              )
            } else if (isCancelledByCustomerStatus) {
              return (
                <span
                  className={`badge px-3 py-2 fw-bold bg-danger`}
                  style={{ fontSize: '0.85rem', minWidth: '135px', textAlign: 'center' }}
                >
                  Canceled
                </span>
              )
            } else {
              // Define available statuses for admins
              let availableStatuses: any;
              if (currentStatus === "Pending") {
                availableStatuses = ["Order placed"];
              } else if (currentStatus === "Order placed") {
                availableStatuses = ["On the way"];
              } else if (currentStatus === "Laundry is cleaned") {
                availableStatuses = ["Completed"];
              }
              // Debug: Log available statuses
              console.log(`Order ID: ${row.orderId}, Available Statuses: ${availableStatuses}`);
              return (
                <select
                  className={`form-select form-select-sm text-white ${currentStatus === "Completed" ? "bg-warning" : "bg-success"}`}
                  value={currentStatus}
                  style={{ width: "155px", textAlign: 'center' }}
                  disabled={availableStatuses?.length === 0}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    console.log(`Order ID: ${row.orderId}, Changing status to: ${newStatus}`);
                    const data = {
                      status: newStatus,
                      id: row._id,
                    };
                    dispatch(updateOrderStatus(data)).then((response) => {
                      if (response.error) {
                        console.error(`Failed to update status for Order ID: ${row.orderId}`, response.error);
                      }
                    });
                  }}
                >
                  <option value={currentStatus}>{currentStatus}</option>
                  {availableStatuses?.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              );
            }
          }
        } else {
          return renderActions ? renderActions(row) : null;
        }
      },
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    });
  }

  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const matchesSearch = headers.some((header) => {
        const content = getCellContent(row, header);
        const text = typeof content === "string" ? content : content?.props?.children ?? "";
        return String(text).toLowerCase().includes(searchTerm.toLowerCase());
      });

      const rowDate = row[dateField] ? moment(row[dateField]) : null;
      const matchesStartDate = startDate ? rowDate?.isSameOrAfter(moment(startDate), 'day') : true;
      const matchesEndDate = endDate ? rowDate?.isSameOrBefore(moment(endDate), 'day') : true;

      return matchesSearch && matchesStartDate && matchesEndDate;
    });
  }, [data, searchTerm, headers, startDate, endDate, dateField]);

  return (
    <div className="card-body py-3">
      {(location.pathname !== "/peakupTiming") && (
        <div className="row align-items-end mb-3">
          <div className="col-md-3">
            <label htmlFor="searchInput" className="form-label fw-bold">Search</label>
            <input
              type="text"
              id="searchInput"
              className="form-control"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="col-md-6 ms-auto d-flex justify-content-end gap-3">
            <div className="w-50">
              <label htmlFor="startDate" className="form-label fw-bold">Start Date</label>
              <input
                type="date"
                id="startDate"
                className="form-control"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="w-50">
              <label htmlFor="endDate" className="form-label fw-bold">End Date</label>
              <input
                type="date"
                id="endDate"
                className="form-control"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={filteredData}
        pagination
        highlightOnHover
        responsive
        persistTableHead
        striped
        noHeader={false}
      />
    </div>
  );
};

export { SharedTable };



// import React, { useState, useMemo, useEffect } from "react";
// import DataTable from "react-data-table-component";
// import moment from "moment";
// import { FaInfoCircle, FaEdit, FaRegCommentDots } from "react-icons/fa";
// import { useLocation, useNavigate } from "react-router-dom";
// import { IMAGE_BASE_URL, orderStatuses } from '../../../_metronic/helpers/crud-helper/consts';
// import { toAbsoluteUrl, EDIT } from "../../../_metronic/helpers";
// import { updatePartnerStatus } from "../../redux/features/partners/partnerAction";
// import { useDispatch } from "react-redux";
// import { updateCategoryStatus } from "../../redux/features/categories/cateogoriesAction";
// import { setEmptyList } from "../../redux/features/categories/categoriesSlice";
// import { updateOrderStatus } from "../../redux/features/orders/orderAction";
// import { OverlayTrigger, Tooltip } from "react-bootstrap";
// import { socket } from "../../utlis/socketInstance";


// const SharedTable = ({ headers, data, renderActions, getDetail, editDetail }) => {
//   const location = useLocation();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [dateField, setDateField] = useState("createdAt");
//   const dispatch: any = useDispatch();
//   const navigate = useNavigate();
//   const noSortHeaders = ["view", "chat", "photo", "image", "Message", "Note", "instructions","Status"];

//   const getHeaderPath = (header, pathname) => {

//     switch (header) {
//       case "Status":
//         if (pathname.includes("/customers")) return "isBlocked";
//         return "status";

//       case "Partner":
//         if (pathname.includes("/services")) return "partnerId.name";
//         return "partner.name";

//       case "Order ID":
//       case "Order Number":
//         return "order.orderId";

//       case "Customer":
//         return "customer.name";

//       case "Pickup Date":
//         return "order.pickupDate";

//       case "Delivery Date":
//         return "order.deliveryDate";

//       case "Payment Method":
//         return "order.paymentType";

//       case "Transaction Date":
//         return "createdAt";

//       case "Delivery Option":
//       case "delivery Option":
//         return "deliveryOptions.deliveryType";

//       case "Service Fee":
//       case "Additional Time":

//       case "Receiver":
//         return "recevierId.name";

//         case "Sender":
//           return "senderId.name";

//       case "photo":
//       case "image":
//       case "name":
//       case "phone":
//       case "email":
//       case "gender":
//       case "Customer Adresses":
//       case "Date Of Birth":
//       case "Date Of Registration":
//       case "Amount":
//       case "view":
//       case "Transaction Number":
//       case "Pickup Time":
//       case "Service Name":
//       case "Per Bag Fee":
//       case "Per Kg Fee":
//       case "Transportation Fee":
//       case "Type":
//         return headerToStaticPathMap[header];

//       default:
//         return header;
//     }
//   };

//   function getOrderChat(row) {
//     console.log('row===>>', row);
//     socket.emit("joinRoom", { orderId: row.orderId });
//     navigate(`chat/${row._id}`)
//   }

//   const headerToStaticPathMap = {
//     "Amount": "amount",
//     "view": "view",
//     "Transaction Number": "transactionId",
//     "Transaction Date": "createdAt",
//     "photo": "photo",
//     "Service Name": "name",
//     "image": "profilePicture",
//     "name": "name",
//     "phone": "phone",
//     "email": "email",
//     "gender": "gender",
//     "Customer Adresses": "formattedAddress",
//     "Date Of Birth": "dob",
//     "Date Of Registration": "createdAt",
//     "Pickup Time": "pickupTime",
//     "Per Bag Fee": "perBagAmount",
//     "Per Kg Fee": "perKgAmount",
//     "Transportation Fee": "transportationFee",
//     "Type": "type",
//     "Additional Time": "additionalTime",
//     "Service Fee": "serviceFee"
//   };

//   const headerMap = {
//     "Order Number": "order.orderId",
//     "Customer": "customer.name",
//     "Amount": "amount",
//     "Pickup Date": "order.pickupDate",
//     "Pickup Time": "pickupTime",
//     "Delivery Date": "order.deliveryDate",
//     "Partner": "partner.name",
//     "delivery Option": "deliveryOptions.deliveryType",
//     "view": "view",
//   };

//   const formatDate = (value) => {
//     try {
//       if (moment(value).isValid()) {
//         const formatStr = location.pathname === "/notifications" ? "MMM DD, YYYY hh:mm A" : "MMM DD, YYYY";
//         return moment(value).format(formatStr);
//       }
//       return value;
//     } catch {
//       return value;
//     }
//   };

//   function capitalizeFirstLetter(str) {
//     if (typeof str !== 'string' || !str.length) return '';
//     return str.charAt(0).toUpperCase() + str.slice(1);
//   }

//   const getPartnerCategories = (row: any) => {
//     dispatch(setEmptyList());
//     navigate(`/categories/${row._id}`);
//   };

//   const getCellContent = (row, header) => {
//     switch (header) {
//       case "chat":
//         return <FaRegCommentDots size={20} style={{ cursor: "pointer" }} onClick={() => getOrderChat(row)} />;
//       case "view":
//         return <FaInfoCircle size={20} style={{ cursor: "pointer" }} onClick={() => getDetail(row)} />;
//       case "services":
//         return <FaInfoCircle size={20}  style={{ cursor: "pointer" }} onClick={() => getPartnerCategories(row)} />;
//       case "image":
//         return (
//           <img
//             src={
//               row.profilePicture
//                 ? `${IMAGE_BASE_URL}${row.profilePicture}`
//                 : toAbsoluteUrl("/media/svg/humans/custom-1.svg")
//             }
//             alt="User"
//             className="rounded-circle border shadow-sm"
//             style={{ width: "50px", height: "50px", objectFit: "cover" }}
//           />
//         );
//       case "photo":
//         return (
//           <img
//             src={
//               row.photo
//                 ? `${IMAGE_BASE_URL}${row.photo}`
//                 : toAbsoluteUrl("/media/svg/humans/custom-1.svg")
//             }
//             alt="User"
//             className="rounded-circle border shadow-sm"
//             style={{ width: "50px", height: "50px", objectFit: "cover" }}
//           />
//         );
//       case "Message":
//         const text = row?.message?.body || row?.message;
//         const truncatedMessage = text?.length > 30
//           ? `${text.substring(0, 30)}...`
//           : text;
//         return text ? (
//           <OverlayTrigger
//             placement="top"
//             overlay={<Tooltip id={`tooltip-note-${row._id}`}>{text}</Tooltip>}
//           >
//             <span
//               style={{
//                 cursor: "pointer",
//                 display: "inline-block",
//                 maxWidth: "200px",
//                 whiteSpace: "nowrap",
//                 overflow: "hidden",
//                 textOverflow: "ellipsis",
//                 verticalAlign: "middle"
//               }}
//             >
//               {truncatedMessage}
//             </span>
//           </OverlayTrigger>
//         ) : "--";

//         return row?.message?.body || row?.message || "--";
//       case EDIT:
//         return <FaEdit size={20} onClick={() => editDetail(row)} />;
//       case "Date Of Registration":
//         return formatDate(row?.createdAt);
//       case "Date Of Birth":
//         return formatDate(row?.dob) || "--";
//       case "Date & Time":
//         return formatDate(row?.createdAt) || "--";
//       case "Customer Adresses":
//         const addressText = row?.formattedAddress;
//         const truncatedAddress =
//           addressText?.length > 30 ? `${addressText.substring(0, 30)}...` : addressText;
//         return addressText ? (
//           <OverlayTrigger
//             placement="top"
//             overlay={<Tooltip id={`tooltip-address-${row._id}`}>{addressText}</Tooltip>}
//           >
//             <span
//               style={{
//                 cursor: "pointer",
//                 display: "inline-block",
//                 maxWidth: "200px",
//                 whiteSpace: "nowrap",
//                 overflow: "hidden",
//                 textOverflow: "ellipsis",
//               }}
//             >
//               {truncatedAddress}
//             </span>
//           </OverlayTrigger>
//         ) : "--";
//       case "Partner":
//         return capitalizeFirstLetter(row?.recevierId?.name) || capitalizeFirstLetter(row?.partner?.name) || capitalizeFirstLetter(row?.partnerId?.name) || "--";
//       case "Order ID":
//         return row?.orderId || "--";
//       case "Amount":
//         return row?.amount !== undefined
//           ? row.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
//           : "--";
//       case "Service Fee":
//         return row?.serviceFee !== undefined
//           ? row.serviceFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
//           : "--";
//       case "days":
//         return row?.duration ?? "--";
//       case "Order":
//         return row?.orderId ?? "--";
//       case "Order Number":
//         return row?.order?.orderId;
//       case "Transaction Number":
//         return row?.transactionId || "--";
//       case "Transaction Date":
//         return formatDate(row?.createdAt) || "--";
//       case "Payment Method":
//         return capitalizeFirstLetter(row?.order?.paymentType) || "--"
//       case "Additional Time":
//         return row?.additionalTime ?? "--";
//       case "Service Name":
//         const path = window.location?.pathname;
//         if (path.includes("/settings")) {
//           return capitalizeFirstLetter(row?.service?.name) ?? "--";
//         } else if (path.includes("/categories")) {
//           return capitalizeFirstLetter(row?.name) ?? "--";
//         } else {
//           return capitalizeFirstLetter(row?.service?.name) ?? capitalizeFirstLetter(row?.name) ?? "--";
//         }
//       case "delivery Option":
//         return capitalizeFirstLetter(row?.deliveryOptions?.deliveryType) ?? "--";
//       case "instructions":
//         const shortText = row?.instructions?.length > 30
//           ? `${row.instructions.substring(0, 30)}...`
//           : row?.instructions;
//         return row?.instructions ? (
//           <span
//             title={row.instructions}
//             style={{ cursor: "pointer" }}
//           >
//             {shortText}
//           </span>
//         ) : "--";
//       case "Service Amount":
//         return row?.deliveryOptions?.serviceFee !== undefined
//           ? row.deliveryOptions.serviceFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
//           : "--";
//       case "Payment Type":
//         return capitalizeFirstLetter(row?.paymentType) ?? "--";
//       case "Delivery Date":
//         return formatDate(row?.deliveryDate);
//       case "Delivery Time":
//         return row?.deliveryTime ?? "--";
//       case "Delivery Type":
//         return capitalizeFirstLetter(row?.deliveryType) ?? "--";
//       case "Pickup Date":
//         return formatDate(row?.pickupDate);
//       case "Pickup Time":
//         return row?.pickupTime ?? "--";
//       case "Per Bag Fee":
//         return row?.perBagAmount !== undefined
//           ? row.perBagAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
//           : "--";
//       case "Per Kg Fee":
//         return row?.perKgAmount !== undefined
//           ? row.perKgAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
//           : "--";
//       case "Transportation Fee":
//         return row?.transportationFee !== undefined
//           ? row.transportationFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
//           : "--";
//       case "Type":
//         return row?.type ? capitalizeFirstLetter(row?.type) : "--";
//       case "Partner Name":
//         return capitalizeFirstLetter(row?.parnter?.name) ?? "--";
//       case "name":
//         return capitalizeFirstLetter(row?.name) ?? "--";
//       case "message":
//         const messageText = row?.message;
//         const truncatedText = messageText?.length > 30
//           ? `${messageText.substring(0, 30)}...`
//           : messageText;
//         return messageText ? (
//           <OverlayTrigger
//             placement="top"
//             overlay={<Tooltip id={`tooltip-${row._id}`}>{messageText}</Tooltip>}
//           >
//             <span
//               style={{
//                 cursor: "pointer",
//                 display: "inline-block",
//                 maxWidth: "200px",
//                 whiteSpace: "nowrap",
//                 overflow: "hidden",
//                 textOverflow: "ellipsis",
//                 verticalAlign: "middle"
//               }}
//             >
//               {truncatedText}
//             </span>
//           </OverlayTrigger>
//         ) : "--";
//       case "Note":
//         const noteText = row?.note;
//         const truncatedNote = noteText?.length > 30
//           ? `${noteText.substring(0, 30)}...`
//           : noteText;
//         return noteText ? (
//           <OverlayTrigger
//             placement="top"
//             overlay={<Tooltip id={`tooltip-note-${row._id}`}>{noteText}</Tooltip>}
//           >
//             <span
//               style={{
//                 cursor: "pointer",
//                 display: "inline-block",
//                 maxWidth: "200px",
//                 whiteSpace: "nowrap",
//                 overflow: "hidden",
//                 textOverflow: "ellipsis",
//                 verticalAlign: "middle"
//               }}
//             >
//               {truncatedNote}
//             </span>
//           </OverlayTrigger>
//         ) : "--";
//       case "Customer":
//         return capitalizeFirstLetter(row?.senderId?.name) || capitalizeFirstLetter(row?.customer?.name) || "--";
//       case "Receiver":
//         return capitalizeFirstLetter(row?.recevierId?.name) || capitalizeFirstLetter(row?.recevierId?.name) || "--";
//       case "Sender":
//         return capitalizeFirstLetter(row?.senderId?.name) || capitalizeFirstLetter(row?.senderId?.name) || "--";
//       case "Current Status":
//         return (
//           <span
//             className={row?.status == "Completed" ? `bg-warning badge px-3 py-2 fw-bold bg-success` : `badge px-3 py-2 fw-bold bg-success`}
//             style={{ fontSize: '0.85rem', minWidth: '120px', textAlign: 'center' }}
//           >
//             {row?.status ?? "--"}
//           </span>
//         );
//       case "Status":
//         const currentPath = window.location?.pathname;
//         if (currentPath.includes("/customers")) {
//           return (
//             <span
//               className={`badge px-3 py-2 fw-bold ${row?.isBlocked ? 'bg-danger' : 'bg-success'}`}
//               style={{ fontSize: '0.85rem' }}
//             >
//               {row?.isBlocked ? 'Blocked' : 'Active'}
//             </span>
//           );
//         }
//         return (
//           <span className="badge bg-primary p-2">{row?.status ?? "--"}</span>
//         );

//       case "Start Time":
//         return row?.from ?? "--";
//       case "End Time":
//         return row?.to ?? "--";

//       default:
//         const val = row[header];
//         return moment(val).isValid() ? formatDate(val) : val ?? "--";
//     }
//   };


//   const getNestedValue = (obj, path) => {
//     return path?.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
//   };

//   const handleSort = (header) => {
//     const path = getHeaderPath(header, location.pathname);
//     return (a, b) => {
//       const aValue = getNestedValue(a, path);
//       const bValue = getNestedValue(b, path);

//       if (moment(aValue).isValid() && moment(bValue).isValid()) {
//         return moment(aValue).isBefore(moment(bValue)) ? -1 : 1;
//       }

//       if (typeof aValue === "number" && typeof bValue === "number") {
//         return aValue - bValue;
//       }

//       if (typeof aValue === "string" && typeof bValue === "string") {
//         return aValue.localeCompare(bValue);
//       }

//       return 0;
//     };
//   };

//   const columns = headers.map((header) => {
//     const isSortable = !noSortHeaders.includes(header);
  
//     return {
//       name: header,
//       selector: (row) =>
//         getNestedValue(row, getHeaderPath(header, location.pathname)),
//       cell: (row) => getCellContent(row, header),
//       sortable: isSortable,
//       sortFunction: isSortable ? handleSort(header) : undefined,
//       wrap: true,
//     };
//   })


//   if (location.pathname === "/orders" || location.pathname === "/deliveryoptions" || location.pathname === "/categories" || location.pathname === "/peakupTiming" || location.pathname === "/settings") {
//     columns.push({
//       name: ((location.pathname === "/orders")) ? "Status" : "Actions",
//       cell: (row) => {
//         const paymentType = row?.paymentType?.toLowerCase();
//         if (location.pathname === "/categories") {
//           const currentStatus = row.status?.toLowerCase() === "active" ? "Active" : "InActive";
//           const isDisabled = location.pathname === "/categories" && currentStatus === "Active";
//           return (
//             <select
//               className={`form-select form-select-sm w-auto text-white 
//               ${currentStatus === "Active"
//                   ? isDisabled
//                     ? "bg-secondary border-0 opacity-75 cursor-not-allowed"
//                     : "bg-success"
//                   : "bg-danger"
//                 }`}
//               value={currentStatus}
//               onChange={(e) => {
//                 const newStatus = e.target.value;
//                 let data = {
//                   status: newStatus,
//                   id: row._id
//                 }
//                 if (location.pathname === "/partners") {
//                   dispatch(updatePartnerStatus(data));
//                 }
//                 if (location.pathname === "/categories") {
//                   dispatch(updateCategoryStatus(data))
//                 }
//               }}
//             >
//               <option value="Active">Active</option>
//               <option value="InActive">InActive</option>
//             </select>
//           );
//         } else if (location.pathname === "/orders") {
//           const currentStatus = row.status || "Order placed";
//           if(row.status == "Completed"){
//             return <span
//             className={row?.status == "Completed"?`bg-warning badge px-3 py-2 fw-bold bg-success`:`badge px-3 py-2 fw-bold bg-success`}
//               style={{ fontSize: '0.85rem', minWidth: '135px', textAlign: 'center' }}
//             >
//               {row?.status ?? "--"}
//             </span>
//           }
//           else {
//             return (
//               <select
//                 className={`form-select form-select-sm text-white ${currentStatus === "Completed" ? "bg-warning" : "bg-success"
//                   }`}
//                 value={currentStatus}
//                 style={{ width: "155px",textAlign: 'center' }}
//                 disabled={currentStatus === "Completed"}
//                 onChange={(e) => {
//                   const newStatus = e.target.value;
//                   if (newStatus === "On the way" || newStatus === "Completed") {
//                     const data = {
//                       status: newStatus,
//                       id: row._id,
//                     };
//                     dispatch(updateOrderStatus(data));
//                   }
//                 }}
//               >
//                 {orderStatuses.map((status) => {
//                   const alwaysDisabled = ["In process", "Laundry is cleaned", "Order placed"].includes(status);

//                   const isOnTheWayInvalid = status === "On the way" && currentStatus !== "Order placed";
//                   const isCompletedInvalid = status === "Completed" && currentStatus !== "Laundry is cleaned";

//                   const shouldDisable = alwaysDisabled || isOnTheWayInvalid || isCompletedInvalid;


//                   return (
//                     <option key={status} value={status} disabled={shouldDisable}>
//                       {status}
//                     </option>
//                   );
//                 })}
//               </select>
//             );
//           }
//         } else {
//           return renderActions ? renderActions(row) : null;
//         }
//       },
//       ignoreRowClick: true,
//       allowOverflow: true,
//       button: true,
//     });
//   }

//   const filteredData = useMemo(() => {
//     return data.filter((row) => {
//       const matchesSearch = headers.some((header) => {
//         const content = getCellContent(row, header);
//         const text = typeof content === "string" ? content : content?.props?.children ?? "";
//         return String(text).toLowerCase().includes(searchTerm.toLowerCase());
//       });

//       const rowDate = row[dateField] ? moment(row[dateField]) : null;
//       const matchesStartDate = startDate ? rowDate?.isSameOrAfter(moment(startDate), 'day') : true;
//       const matchesEndDate = endDate ? rowDate?.isSameOrBefore(moment(endDate), 'day') : true;

//       return matchesSearch && matchesStartDate && matchesEndDate;
//     });
//   }, [data, searchTerm, headers, startDate, endDate, dateField]);

//   return (
//     <div className="card-body py-3">
//       {(location.pathname !== "/peakupTiming") && (
//         <div className="row align-items-end mb-3">
//           <div className="col-md-3">
//             <label htmlFor="searchInput" className="form-label fw-bold">Search</label>
//             <input
//               type="text"
//               id="searchInput"
//               className="form-control"
//               placeholder="Search..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <div className="col-md-6 ms-auto d-flex justify-content-end gap-3">
//             <div className="w-50">
//               <label htmlFor="startDate" className="form-label fw-bold">Start Date</label>
//               <input
//                 type="date"
//                 id="startDate"
//                 className="form-control"
//                 value={startDate}
//                 onChange={(e) => setStartDate(e.target.value)}
//               />
//             </div>

//             <div className="w-50">
//               <label htmlFor="endDate" className="form-label fw-bold">End Date</label>
//               <input
//                 type="date"
//                 id="endDate"
//                 className="form-control"
//                 value={endDate}
//                 onChange={(e) => setEndDate(e.target.value)}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//       <DataTable
//         columns={columns}
//         data={filteredData}
//         pagination
//         highlightOnHover
//         responsive
//         persistTableHead
//         striped
//         noHeader={false}
//       />
//     </div>
//   );
// };

// export { SharedTable };
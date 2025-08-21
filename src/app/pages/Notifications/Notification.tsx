import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import { setCurrentPage, setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { useNavigate } from "react-router-dom";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/deliveryOptions/deliverySlice";
import { FetchNotification } from "../../redux/features/notification/notificationAction";
import SharedPagination from "../../modules/common/sharedPagination";

const Notifications = () => {
    const dispatch:any = useDispatch();
    const { usersPerPage, currentPage } = useSelector((state:any) => state.userCommonSlice);
    const { notification, pagination, loading } = useSelector((state:any) => state.notificationsSlice);
    
    // Add "Note" to the headers array
    const headers = ["Receiver", "Sender", "Message", "Note", "Date & Time"];
    const className = "mb-5 mb-xl-8";
    const totalPages = Math.ceil(pagination?.totalRecords / usersPerPage);

    useEffect(() => {
        dispatch(FetchNotification({ page: currentPage, usersPerPage }));
    }, [dispatch, currentPage]);

    const openDeleteUserModel = (row) => {        
        dispatch(setSelectedRow(row));
        dispatch(setConfirmDeleteModal(true));
    };

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page));
        dispatch(FetchNotification({ page, usersPerPage }));
    };

    const renderActions = (row) => (        
        <>
            {/* <button
                onClick={() => openDeleteUserModel(row)}
                className={`btn btn-sm`}
            >
                <i className="bi bi-trash-fill text-danger fs-5"></i>
            </button> */}
        </>
    );

    const getDetail = (row) => {
    };

    const editDetail = (row) => {
    };

    return (
        <div>
            <div className={`card ${className}`}>
                <div className="card-header border-0 py-3">
                    <h3 className="card-title align-items-start flex-column">
                        <span className="card-label fw-bold fs-3 mb-1">Notifications</span>
                    </h3>
                </div>

                {loading ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : notification && notification?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={notification}
                            renderActions={renderActions}
                            getDetail={getDetail}
                            editDetail={editDetail}
                        />
                    </>
                ) : (
                    <NoDataComponent
                        message="No data available at the moment."
                    />
                )}
            </div>

            {notification?.length > 0 && !loading && (
                <SharedPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    );
};

export { Notifications };
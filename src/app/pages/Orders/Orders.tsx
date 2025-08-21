import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import { setCurrentPage, setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/deliveryOptions/deliverySlice";
import SharedPagination from "../../modules/common/sharedPagination";
import { FetchOrders } from "../../redux/features/orders/orderAction";
import { socket } from "../../utlis/socketInstance";

const Orders = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const { usersPerPage, currentPage } = useSelector((state: any) => state.userCommonSlice);
    const headers = ["Order ID", "Customer", "Pickup Date", "Pickup Time", "Delivery Date", "Partner", "Delivery Option", "View", "Chat"];
    const className = "mb-5 mb-xl-8";
    const { orders, pagination }: any = useSelector((state: any) => state.ordersSlice);
    const totalPages: any = Math.ceil(pagination?.totalRecords / usersPerPage);
    const location = useLocation();

    useEffect(() => {
        const handleNotification = () => {
       
        };
      
        const handleNewMessage = (data: { orderId?: string }) => {
          const orderId = data?.orderId;
          const chatRoute = `/orders/chat/${orderId}`;
          if (location.pathname !== chatRoute) {
            
          }
        };
      
        socket.on("notification", handleNotification);
        socket.on("cancelOrder", handleNotification);
        socket.on("expireOrder", handleNotification);
        // socket.on("newMessage", handleNewMessage);
      
        return () => {
          socket.off("notification", handleNotification);
          socket.off("cancelOrder", handleNotification);
          socket.off("expireOrder", handleNotification);
        //   socket.off("newMessage", handleNewMessage);
        };
      }, [currentPage, usersPerPage, location.pathname, dispatch]);

    useEffect(() => {
        dispatch(FetchOrders({ page: currentPage, usersPerPage }))
    }, [dispatch, currentPage]);


    const openDeleteUserModel = (row: any) => {
        dispatch(setSelectedRow(row));
        dispatch(dispatch(setConfirmDeleteModal(true)))
    };

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page))
        dispatch(FetchOrders({ page, usersPerPage }));
    };

    const renderActions = (row: any) => (
        <>
            {/* <button
                onClick={() => openDeleteUserModel(row)}
                className={`btn btn-sm`}
            >
                <i className="bi bi-trash-fill text-danger fs-5"></i>
            </button> */}
        </>
    );


    const getDetail = (row: any) => {
        navigate(`/orders/${row._id}`);
    };

    const editDetail = (row: any) => {

    };

    return (
        <div>
            <div className={`card ${className}`}>
                <div className="card-header border-0 py-3 align-items-center">
                    <h3 className="card-title align-items-start flex-column">
                        <span className="card-label fw-bold fs-3">Orders</span>
                    </h3>
                </div>

                {orders && orders?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={orders}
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

            {/* {orders?.length > 0 && <SharedPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />} */}
        </div>
    );
};

export { Orders };

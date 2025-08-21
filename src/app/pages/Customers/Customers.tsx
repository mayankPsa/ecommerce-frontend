import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import { setCurrentPage, setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { useNavigate } from "react-router-dom";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/deliveryOptions/deliverySlice";
import SharedPagination from "../../modules/common/sharedPagination";
import { FetchCustomers } from "../../redux/features/Customers/customerAction";

const Customers = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const { usersPerPage, currentPage } = useSelector((state: any) => state.userCommonSlice);
    const headers =["image", "name", "phone", "email","gender","Customer Adresses", "Status", "Date Of Birth", "Date Of Registration" ]
    const className = "mb-5 mb-xl-8";
    const { customers, pagination } = useSelector((state: any) => state.customerSlice);
    const totalPages = Math.ceil(pagination?.totalRecords / usersPerPage);

    useEffect(() => {
        dispatch(FetchCustomers({ page: currentPage, usersPerPage }))
    }, [dispatch, currentPage]);


    const openDeleteUserModel = (row: any) => {        
        dispatch(setSelectedRow(row));
        dispatch(dispatch(setConfirmDeleteModal(true)))
    };

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page))
        dispatch(FetchCustomers({ page, usersPerPage }));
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
    };

    const editDetail = (row: any) => {

    };

    return (
        <div>
            <div className={`card ${className}`}>
                <div className="card-header border-0 py-3 align-items-center">
                    <h3 className="card-title align-items-start flex-column">
                        <span className="card-label fw-bold fs-3">Customers</span>
                    </h3>
                </div>

                {customers && customers?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={customers}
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

            {/* {customers?.length > 0 && <SharedPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />} */}
        </div>
    );
};

export { Customers };

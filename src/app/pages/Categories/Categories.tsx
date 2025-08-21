import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import { setCurrentPage, setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { useNavigate, useParams } from "react-router-dom";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/deliveryOptions/deliverySlice";
import { FetchNotification } from "../../redux/features/notification/notificationAction";
import SharedPagination from "../../modules/common/sharedPagination";
import { Fetchcatgories } from "../../redux/features/categories/cateogoriesAction";

const Categories = () => {
    const dispatch: any = useDispatch();
    const { id } = useParams();
    const { usersPerPage, currentPage } = useSelector((state: any) => state.userCommonSlice);
    const headers = ["photo", "Service Name", "Sub Title", "Partner"];
    const className = "mb-5 mb-xl-8";
    const { categories, pagination } = useSelector((state: any) => state.categoriesSlice);
    const totalPages = Math.ceil(pagination?.totalRecords / usersPerPage);

    useEffect(() => {
        if (id) {
            dispatch(Fetchcatgories({ page: currentPage, usersPerPage, partnerId: id }))
        } else {
            dispatch(Fetchcatgories({ page: currentPage, usersPerPage, partnerId: "" }))
        }
    }, [dispatch, currentPage, id]);


    const openDeleteUserModel = (row: any) => {
        dispatch(setSelectedRow(row));
        dispatch(dispatch(setConfirmDeleteModal(true)))
    };

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page))
        dispatch(Fetchcatgories({ page, usersPerPage, partnerId: "" }));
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
                <div className="card-header border-0 py-3">
                    <h3 className="card-title align-items-start flex-column">
                        <span className="card-label fw-bold fs-3 mb-1">Services</span>
                    </h3>
                </div>

                {categories && categories?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={categories}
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

            {/* {notification?.length > 0 && <SharedPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />} */}
        </div>
    );
};

export { Categories };

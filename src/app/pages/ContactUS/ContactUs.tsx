import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import { setCurrentPage } from "../../redux/features/partners/partnerSlice";
import { FetchContactUSListing } from "../../redux/features/Contactus/contactusAction";

const ContactUs = () => {
    const dispatch: any = useDispatch();
    const { usersPerPage, currentPage } = useSelector((state: any) => state.userCommonSlice);
    const headers = ["Name", "Email", "PhoneNumber", "CreatedAt", "Message"];
    const className = "mb-5 mb-xl-8";
    const { contactus, pagination } = useSelector((state: any) => state.contactusSlice);
    const totalPages = Math.ceil(pagination?.totalRecords / usersPerPage);

    useEffect(() => {
        dispatch(FetchContactUSListing({ page: currentPage, usersPerPage }))
    }, [dispatch, currentPage]);

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page))
        dispatch(FetchContactUSListing({ page, usersPerPage }));
    };

    const renderActions = (row: any) => (
        <>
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
                        <span className="card-label fw-bold fs-3 mb-1">Contact Us</span>
                    </h3>
                </div>

                {contactus && contactus?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={contactus}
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
        </div>
    );
};

export { ContactUs };

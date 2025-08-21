import { useEffect, useState } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import SearchBar from "../../modules/common/searchBar";
import {
    FetchPartners,
} from "../../redux/features/partners/partnerAction";
import SharedPagination from "../../modules/common/sharedPagination";
import { setCurrentPage, setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import "./style.scss";

const Partners = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const users = useSelector((state: any) => state.userSlice.users);
    const state = useSelector((state: any) => state.userSlice);
    const { usersPerPage, currentPage } = useSelector((state: any) => state.userCommonSlice);
    const headers = ["Image", "Name", "Email", "Phone", "View", "Edit", "Services"];
    const className = "mb-5 mb-xl-8";
    const totalPages = Math.ceil(state.pagination.totalRecords / usersPerPage);

    useEffect(() => {
        dispatch(FetchPartners({ page: currentPage, usersPerPage }));
    }, [dispatch, currentPage]);

    const handleSearch = (query) => {
        let currentPage = 1;

        if (query.length > 3 || query.length === 0) {
            dispatch(FetchPartners({ page: currentPage, usersPerPage, query }));
        }

    };

    const renderActions = (row: any) => (
        <></>
    );

    const getDetail = (row: any) => {
        navigate(`/partners/${row._id}`);
    };

    const editDetail = (row: any) => {
        navigate(`/partners/edit/${row._id}`);
    };

    const createTestAccount = () => {
        navigate(`/partners/add`);
        dispatch(setSelectedUser({}))
    };

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page))
        dispatch(FetchPartners({ page, usersPerPage }));
    };

    const formattedUsers = users?.length
        ? users.map(user => ({
            ...user,
            phoneNumber: user.countryCode && user.phoneNumber
                ? `${user.countryCode} ${user.phoneNumber}`
                : user.phoneNumber || '',
        })) : [];

    return (
        <div>
            <div className={`card ${className}`}>
                <div className="card-header border-0 py-3 align-items-center">
                    <h3 className="card-title align-items-start mb-0 mt-0 flex-column">
                        <span className="card-label fw-bold fs-3 ">Partners</span>
                    </h3>
                    <div className="d-flex gap-2">
                        {/* <SearchBar
                            placeholder="Search by name, email, number..."
                            onSearch={handleSearch}
                        /> */}
                        
                        {(users?.length === 0) && (
                        <button
                            className={`gradient-primary text-white ${users?.length === 1 ? 'disabled-btn' : ''}`}
                            onClick={createTestAccount}
                            disabled={users?.length === 1}
                        >
                            <FaPlus className="bi bi-plus-lg me-2" /> Create Account
                        </button>
                        )}

                    </div>
                </div>

                {users && users?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={formattedUsers}
                            renderActions={renderActions}
                            getDetail={getDetail}
                            editDetail={editDetail}
                        />
                    </>
                ) : (
                    <NoDataComponent
                        message="No partners available at the moment."
                    />
                )}
            </div>

            {/* {users?.length > 0 && <SharedPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />} */}
        </div>
    );
};

export { Partners };

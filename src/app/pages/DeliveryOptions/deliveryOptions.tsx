import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import SearchBar from "../../modules/common/searchBar";
import { setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaPlus } from "react-icons/fa";
import { DeleteOption, FetchDeliveryOptions } from "../../redux/features/deliveryOptions/deliveryAction";
import ConfirmationModal from "../../modules/common/SharedConfirmatioModal";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/deliveryOptions/deliverySlice";
import { DELETE_CNFRM_MESSAGE } from "../../../_metronic/helpers/crud-helper/consts";

const DeliveryOptions = () => {
    const dispatch: any = useDispatch();
    const navigate = useNavigate();
    const commonUserSlice = useSelector((state: any) => state.deliveryCommonSlice);
    const headers = ["Service Fee", "Delivery Type", "days", "Additional Time"];
    const className = "mb-5 mb-xl-8";
    const { options } = useSelector((state: any) => state.deliveryOptionsSlice);

    useEffect(() => {
        dispatch(FetchDeliveryOptions())
    }, [dispatch]);

    const handleDelete = () => {
        dispatch(DeleteOption({ id: commonUserSlice?.selectedRow._id }));
    };
    const openDeleteUserModel = (row: any) => {
        dispatch(setSelectedRow(row));
        dispatch(dispatch(setConfirmDeleteModal(true)))
    };

    const renderActions = (row: any) => (
        <>
            <div className="d-flex align-items-center gap-2">
                <button
                    className="btn btn-sm"
                    onClick={() => editDetail(row)}
                >
                    <FaEdit size={20} />
                </button>
                <button
                    onClick={() => openDeleteUserModel(row)}
                    className={`btn btn-sm`}
                >
                    <i className="bi bi-trash-fill text-danger fs-5"></i>
                </button>
            </div>
        </>
    );


    const getDetail = (row: any) => {
    };

    const editDetail = (row: any) => {
        dispatch(setSelectedRow(row));
        navigate(`/deliveryoptions/edit/${row._id}`);
    };

    const createoptions = () => {
        navigate(`/deliveryoptions/add`);
        dispatch(setSelectedUser({}))
        dispatch(setSelectedRow({}));
    };

    return (
        <div>
            <div className={`card ${className}`}>
                <div className="card-header border-0 py-3 align-items-center">
                    <h3 className="card-title align-items-start flex-column">
                        <span className="card-label fw-bold fs-3 mb-1">Delivery Types</span>
                    </h3>
                    <div className="d-flex flex-column">
                        <button
                            className="gradient-primary text-white"
                            onClick={() => createoptions()}
                        >
                            <FaPlus className="bi bi-plus-lg me-2" />  Add Delivery Type
                        </button>

                        {/* <SearchBar
                            placeholder="Search by name, email, number..."
                            onSearch={handleSearch}
                        /> */}
                    </div>
                </div>

                {options && options?.length > 0 ? (
                    <>
                        <SharedTable
                            headers={headers}
                            data={options}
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

            <ConfirmationModal
                show={commonUserSlice?.confirmDeleteModal}
                onHide={() => dispatch(setConfirmDeleteModal(false))}
                onConfirm={handleDelete}
                title='Delete Delivery Options'
                message={DELETE_CNFRM_MESSAGE}
                confirmText="Delete"
                cancelText="Cancel"
                buttonColor={"#dc3545"}
            />

        </div>
    );
};

export { DeliveryOptions };

import { useEffect } from "react";
import { SharedTable } from "../../modules/common/table";
import { useDispatch, useSelector } from "react-redux";
import NoDataComponent from "../../modules/common/nodataMessage";
import SearchBar from "../../modules/common/searchBar";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaPlus } from "react-icons/fa";
import { DeleteSetting, FetchSettingDetail } from "../../redux/features/settings/settingAction";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/settings/settingSlice";
import ConfirmationModal from "../../modules/common/SharedConfirmatioModal";
import { DELETE_CNFRM_MESSAGE } from "../../../_metronic/helpers";

const SettingsPage = () => {
  const dispatch: any = useDispatch();
  const navigate = useNavigate();

  const { settingsInfo, confirmDeleteModal, selectedRow } = useSelector(
    (state: any) => state.settingCommonSlice
  );

  const headers = [
    "Service Name",
    "Partner",
    "Per Bag Fee",
    "Per Kg Fee",
    "Transportation Fee",
    "Type"
  ];

  useEffect(() => {
    dispatch(FetchSettingDetail());
  }, [dispatch]);

  const handleSearch = (query: string) => {
    // If search needed later
  };

  const openDeletePeakupModel = (row: any) => {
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

        {row?.type === 'regular' ? (
          <button
            onClick={() => openDeletePeakupModel(row)}
            className="btn btn-sm"
          >
            <i className="bi bi-trash-fill text-danger fs-5"></i>
          </button>
        ) : (
          <button className="btn btn-sm" disabled>
            <i className="bi bi-trash-fill text-muted fs-5"></i>
          </button>
        )}
      </div>
    </>
  );

  const getDetail = (row: any) => {
    // Optional - if needed for view modal
  };


  const handleDelete = () => {
    dispatch(DeleteSetting({ id: selectedRow?._id }))
  };

  const editDetail = (row: any) => {
    navigate(`/settings/edit/${row._id}`);
  };

  const createSetting = () => {
    navigate(`/settings/add`);
    dispatch(setSelectedRow({}));
  };

  return (
    <div>
      <div className="card mb-5 mb-xl-8">
        <div className="card-header border-0 py-3 align-items-center">
          <h3 className="card-title align-items-start flex-column">
            <span className="card-label fw-bold fs-3 mb-1">Service Fees</span>
          </h3>
          <div className="d-flex flex-column">
            <button
              className="gradient-primary text-white"
              onClick={createSetting}
            >
              <FaPlus className="bi bi-plus-lg me-2" /> Add Service Fees
            </button>
          </div>
        </div>

        {settingsInfo && settingsInfo?.length > 0 ? (
          <SharedTable
            headers={headers}
            data={settingsInfo}
            renderActions={renderActions}
            getDetail={getDetail}
            editDetail={editDetail}
          />
        ) : (
          <NoDataComponent message="No settings available at the moment." />
        )}
      </div>
      <ConfirmationModal
        show={confirmDeleteModal}
        onHide={() => dispatch(setConfirmDeleteModal(false))}
        onConfirm={handleDelete}
        title='Delete Setting'
        message={DELETE_CNFRM_MESSAGE}
        confirmText="Delete"
        cancelText="Cancel"
        buttonColor={"#dc3545"}
      />
    </div>
  );
};

export { SettingsPage };

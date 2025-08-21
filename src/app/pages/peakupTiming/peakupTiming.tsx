import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { DELETE_CNFRM_MESSAGE } from "../../../_metronic/helpers/crud-helper/consts";
import { DeleteIcon, FetchTimings, updateTimingStatus } from "../../redux/features/peakupTiming/peakupTiningAction";
import NoDataComponent from "../../modules/common/nodataMessage";
import { SharedTable } from "../../modules/common/table";
import ConfirmationModal from "../../modules/common/SharedConfirmatioModal";
import { setConfirmDeleteModal, setSelectedRow } from "../../redux/features/peakupTiming/peakupTimingSlice";
import { ButtonGroup, Dropdown } from "react-bootstrap";

const PeakupTiming = () => {
  const dispatch: any = useDispatch();
  const navigate = useNavigate();
  const headers = ["Start Time", "End Time", "CreatedAt"]
  const { peakupTimings, confirmDeleteModal, selectedRow, usersPerPage, currentPage } = useSelector((state: any) => state.peakupTimingSlice);

  useEffect(() => {
    dispatch(FetchTimings({ page: currentPage, usersPerPage }));
  }, [dispatch]);

  const createPeakupTime = () => {
    dispatch(setSelectedUser({}));
    navigate(`/peakupTiming/add`);
  };

  const handleDelete = () => {
    dispatch(DeleteIcon({ id: selectedRow?._id }))
  };

  const openDeletePeakupModel = (row: any) => {
    dispatch(setSelectedRow(row));
    dispatch(dispatch(setConfirmDeleteModal(true)))
  };

  const toggleActiveStatus = (row: any, status: boolean) => {
    dispatch(updateTimingStatus({ id: row._id, status: status }))
  };

  const renderActions = (row: any) => (
    <>

      <Dropdown as={ButtonGroup} className="ms-2">
        <Dropdown.Toggle
          variant={row.isActive ? "secondary" : "danger"}
          size="sm"
          className="text-white"
        >
          {row.isActive ? "Active" : "In Active"}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item
            onClick={() => toggleActiveStatus(row, true)}
            disabled={row.isActive}
          >
            Active
          </Dropdown.Item>
          <Dropdown.Item
            onClick={() => toggleActiveStatus(row, false)}
            disabled={!row.isActive}
          >
            In Active
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>

      <button
        onClick={() => openDeletePeakupModel(row)}
        className={`btn btn-sm`}
      >
        <i className="bi bi-trash-fill text-danger fs-5"></i>
      </button>
    </>
  );

  const getDetail = (row: any) => {
  };

  const editDetail = (row: any) => {
  };


  return (
    <div className="container py-4">
      <div className="card mb-5 mb-xl-8">
        <div className="card-header border-0 py-3 d-flex justify-content-between align-items-center">
          <h3 className="card-title fw-bold fs-3">Delivery Pick Up Timings</h3>
          <button className="btn gradient-primary text-white" onClick={createPeakupTime}>
            <FaPlus className="me-2" /> Add Pick Up Time
          </button>
        </div>

        {peakupTimings && peakupTimings?.length > 0 ? (
          <>
            <SharedTable
              headers={headers}
              data={peakupTimings}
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
      <ConfirmationModal
        show={confirmDeleteModal}
        onHide={() => dispatch(setConfirmDeleteModal(false))}
        onConfirm={handleDelete}
        title='Delete Peakup Timing'
        message={DELETE_CNFRM_MESSAGE}
        confirmText="Delete"
        cancelText="Cancel"
        buttonColor={"#dc3545"}
      />
    </div>
  );
};

export { PeakupTiming };

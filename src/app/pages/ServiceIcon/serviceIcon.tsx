import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaEllipsisV, FaEdit, FaTrash } from "react-icons/fa";
import { DeleteIcon, FetchIcons } from "../../redux/features/icons/iconsAction";
import { setSelectedUser } from "../../redux/features/partners/partnerSlice";
import { IMAGE_BASE_URL } from "../../../_metronic/helpers/crud-helper/consts";
import { setConfirmDeleteModal, setSelectedIcon } from "../../redux/features/icons/iconsSlice";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import ConfirmationModal from "../../modules/common/SharedConfirmatioModal";
import { capitalizeFirstLetter } from "../../../_metronic/helpers";

const ServiceIcon = () => {
  const dispatch: any = useDispatch();
  const navigate = useNavigate();
  const { serviceIcons,selectedIcon,confirmDeleteModal } = useSelector((state: any) => state.serviceIconsSlice);

  useEffect(() => {
    dispatch(FetchIcons());
  }, [dispatch]);

  const createIcon = () => {
    dispatch(setSelectedIcon({}));
    navigate(`/serviceIcon/add`);
  };

  const handleEdit = (icon: any) => {
    dispatch(setSelectedUser(icon));
    navigate(`/serviceIcon/edit/${icon._id}`);
  };

  const confirmDelete = (icon: string) => {
    dispatch(setSelectedIcon(icon))
    dispatch(setConfirmDeleteModal(true))
  };

  const handleDelete = () => {
    if (selectedIcon) {
      dispatch(DeleteIcon({ id: selectedIcon?._id }));
      dispatch(setConfirmDeleteModal(false))
      dispatch(setSelectedIcon({}))
    }
  };

  return (
    <>
    <div className="container py-4">
      <div className="card mb-5 mb-xl-8">
        <div className="card-header border-0 py-3 d-flex justify-content-between align-items-center">
          <h3 className="card-title fw-bold fs-3">Icons</h3>
          <button className="btn gradient-primary text-white" onClick={createIcon}>
            <FaPlus className="me-2" /> Upload Icon
          </button>
        </div>
        <div className="card-body">
          <div className="row g-4">
            {serviceIcons?.length > 0 ? (
              serviceIcons.map((icon: any) => (
                <div key={icon._id} className="col-md-3">
                  <div className="card text-center shadow-sm p-3 position-relative">
                    {/* Dropdown button */}
                    <div className="dropdown position-absolute top-0 end-0 m-2">
                      <button
                        className="btn btn-sm btn-light"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <FaEllipsisV />
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end">
                        <li>
                          <button className="dropdown-item" onClick={() => handleEdit(icon)}>
                            <FaEdit className="me-2" /> Edit
                          </button>
                        </li>
                        <li>
                          <button className="dropdown-item text-danger" onClick={() => confirmDelete(icon)}>
                            <FaTrash className="me-2" /> Delete
                          </button>
                        </li>
                      </ul>
                    </div>

                    {/* Centered Image */}
                    <div className="d-flex justify-content-center mb-2">
                      <img
                        src={`${IMAGE_BASE_URL}${icon.imageUrl}`}
                        alt="icon"
                        style={{
                          width: 100,
                          height: 100,
                          objectFit: "cover",
                          borderRadius: "50%",
                          border: "2px solid #eee",
                        }}
                      />
                    </div>

                    {/* Icon Name */}
                    <h6 className="fw-semibold text-truncate mb-0">{(icon?.name) ? capitalizeFirstLetter(icon?.name) : ''}</h6>
                    <OverlayTrigger
                      placement="bottom"
                      overlay={<Tooltip id={`tooltip-${icon._id}`}>{icon.description || ''}</Tooltip>}
                    >
                      <p className="text-muted small text-truncate" style={{ cursor: 'pointer' }}>
                        {icon.description || ''}
                      </p>
                    </OverlayTrigger>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-5">No service icons found.</div>
            )}
          </div>
        </div>
      </div>
    </div>

    <ConfirmationModal
        show={confirmDeleteModal}
        onHide={() => dispatch(setConfirmDeleteModal(false))}
        onConfirm={handleDelete}
        title="Delete Service Icon"
        message="Are you sure you want to delete this service icon?"
        confirmText="Delete"
        cancelText="Cancel"
        buttonColor="#dc3545"
      />
    </>
  );
};

export { ServiceIcon };

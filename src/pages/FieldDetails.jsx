import { useNavigate, useSearchParams } from "react-router-dom";
import {
  getFieldById,
  getActivities,
  deleteField,
} from "../services/storage";

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

function splitDate(iso) {
  const [year, month, day] = iso.split("-");
  return { day, monthYear: `${MONTHS[Number(month) - 1]} ${year}` };
}

function FieldDetails() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const field = getFieldById(id);

  if (!field) {
    return (
      <div className="field-details-page">
        <div className="field-details-top">
          <button
            onClick={() => navigate("/fields")}
            className="back-to-fields"
          >
            ← My Fields
          </button>
        </div>
        <div className="field-details-header-simple">
          <h1>Field not found</h1>
        </div>
      </div>
    );
  }

  const activities = getActivities()
    .filter((a) => String(a.fieldId) === String(field.id))
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this field?"
    );

    if (confirmDelete) {
      deleteField(field.id);
      navigate("/fields");
    }
  };

  return (
    <div className="field-details-page">

      <div className="field-details-top">
        <button
          onClick={() => navigate("/fields")}
          className="back-to-fields"
        >
          ← My Fields
        </button>

        <button
          onClick={() => navigate(`/edit-field?id=${field.id}`)}
          className="field-edit-top-button"
        >
          Edit Field
        </button>
      </div>

      <div className="field-details-header-simple">

        <div>
          <div className="field-details-label">
            FIELD DETAILS
          </div>

          <h1>{field.name}</h1>

          <p>
            View the details and recent activities recorded
            for this field.
          </p>
        </div>

      </div>


      <div className="field-details-main">

        <div className="field-details-title">
          <div>
            <span>FIELD INFORMATION</span>
            <h2>{field.name}</h2>
          </div>

          <div className="field-status">
            ACTIVE FIELD
          </div>
        </div>


        <div className="field-details-information">

          <div className="detail-box">
            <span>AREA</span>
            <strong>{field.area} hectares</strong>
          </div>

          <div className="detail-box">
            <span>MAIN CROP</span>
            <strong>{field.crop}</strong>
          </div>

          <div className="detail-box">
            <span>SOIL TYPE</span>
            <strong>{field.soil}</strong>
          </div>

        </div>


        <div className="field-activities-section">

          <div className="field-activities-heading">

            <div>
              <span>FIELD ACTIVITIES</span>
              <h2>Recent records</h2>
            </div>

            <button
              className="field-add-activity"
              onClick={() => navigate(`/add-activity?field=${field.id}`)}
            >
              + Add Activity
            </button>

          </div>


          <div className="field-activity-list">

            {activities.length === 0 ? (
              <p className="advisory-empty">
                No activities recorded for this field yet.
              </p>
            ) : (
              activities.map((a) => {
                const { day, monthYear } = splitDate(a.date);

                return (
                  <div className="field-activity-row" key={a.id}>

                    <div className="activity-date-block">
                      <strong>{day}</strong>
                      <span>{monthYear}</span>
                    </div>

                    <div className="activity-row-content">
                      <div>
                        <span>{a.type.toUpperCase()}</span>
                        <h3>{a.notes || a.type}</h3>
                      </div>

                      <p>{field.name}</p>
                    </div>

                  </div>
                );
              })
            )}

          </div>

        </div>


        <div className="field-details-actions">

          <button
            className="field-edit-button"
            onClick={() => navigate(`/edit-field?id=${field.id}`)}
          >
            Edit Field
          </button>

          <button
            className="field-delete-button"
            onClick={handleDelete}
          >
            Delete Field
          </button>

        </div>

      </div>

    </div>
  );
}

export default FieldDetails;
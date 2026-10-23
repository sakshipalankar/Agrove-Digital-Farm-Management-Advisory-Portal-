import { useNavigate } from "react-router-dom";

function FieldDetails() {
  const navigate = useNavigate();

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
          onClick={() => navigate("/edit-field")}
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

          <h1>Main Field</h1>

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
            <h2>Main Field</h2>
          </div>

          <div className="field-status">
            ACTIVE FIELD
          </div>
        </div>


        <div className="field-details-information">

          <div className="detail-box">
            <span>AREA</span>
            <strong>2.5 hectares</strong>
          </div>

          <div className="detail-box">
            <span>MAIN CROP</span>
            <strong>Wheat</strong>
          </div>

          <div className="detail-box">
            <span>SOIL TYPE</span>
            <strong>Black Soil</strong>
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
              onClick={() => navigate("/add-activity")}
            >
              + Add Activity
            </button>

          </div>


          <div className="field-activity-list">

            <div className="field-activity-row">

              <div className="activity-date-block">
                <strong>15</strong>
                <span>SEP 2026</span>
              </div>

              <div className="activity-row-content">
                <div>
                  <span>SOWING</span>
                  <h3>Wheat sowing</h3>
                </div>

                <p>Main Field</p>
              </div>

            </div>


            <div className="field-activity-row">

              <div className="activity-date-block">
                <strong>12</strong>
                <span>SEP 2026</span>
              </div>

              <div className="activity-row-content">
                <div>
                  <span>IRRIGATION</span>
                  <h3>Field irrigation</h3>
                </div>

                <p>Main Field</p>
              </div>

            </div>

          </div>

        </div>


        <div className="field-details-actions">

          <button
            className="field-edit-button"
            onClick={() => navigate("/edit-field")}
          >
            Edit Field
          </button>

          <button
            className="field-delete-button"
            onClick={() => {
              const confirmDelete = window.confirm(
                "Are you sure you want to delete this field?"
              );

              if (confirmDelete) {
                navigate("/fields");
              }
            }}
          >
            Delete Field
          </button>

        </div>

      </div>

    </div>
  );
}

export default FieldDetails;
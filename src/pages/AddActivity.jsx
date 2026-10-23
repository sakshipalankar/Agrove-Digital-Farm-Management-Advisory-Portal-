import { useNavigate } from "react-router-dom";

function AddActivity() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/activities");
  };

  return (
    <div className="add-activity-page">

      {/* HEADER */}
      <section className="add-activity-header">
        <div>
          <div className="add-activity-label">
            FARM ACTIVITY
          </div>

          <h1>
            Record a new
            <span>activity.</span>
          </h1>

          <p>
            Add a farming activity to keep your
            seasonal records organized.
          </p>
        </div>

        <button
          className="back-activities-button"
          onClick={() => navigate("/activities")}
        >
          ← Activities
        </button>
      </section>


      {/* FORM CONTENT */}
      <section className="add-activity-content">

        <div className="activity-form-intro">
          <span>ACTIVITY DETAILS</span>
          <h2>Record farming activity</h2>
        </div>


        <form
          className="add-activity-form"
          onSubmit={handleSubmit}
        >

          {/* FIELD */}
          <div className="activity-form-field">
            <label htmlFor="activityField">
              Field
            </label>

            <select
              id="activityField"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select field
              </option>

              <option value="Main Field">
                Main Field
              </option>

              <option value="Vegetable Field">
                Vegetable Field
              </option>
            </select>
          </div>


          {/* ACTIVITY TYPE */}
          <div className="activity-form-field">
            <label htmlFor="activityType">
              Activity Type
            </label>

            <select
              id="activityType"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select activity
              </option>

              <option value="Sowing">
                Sowing
              </option>

              <option value="Irrigation">
                Irrigation
              </option>

              <option value="Pesticide">
                Pesticide
              </option>

              <option value="Fertiliser">
                Fertiliser
              </option>

              <option value="Harvest">
                Harvest
              </option>
            </select>
          </div>


          {/* DATE */}
          <div className="activity-form-field">
            <label htmlFor="activityDate">
              Date
            </label>

            <input
              id="activityDate"
              type="date"
              required
            />
          </div>


          {/* NOTES */}
          <div className="activity-form-field full-field">
            <label htmlFor="activityNotes">
              Notes
            </label>

            <textarea
              id="activityNotes"
              placeholder="Add notes about this activity"
              rows="5"
            ></textarea>
          </div>


          {/* ACTIONS */}
          <div className="add-activity-actions">

            <button
              type="button"
              className="cancel-activity-button"
              onClick={() => navigate("/activities")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-activity-button"
            >
              Save Activity →
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default AddActivity;
import { useNavigate } from "react-router-dom";

function EditActivity() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend will be connected later.
    // For now, return to Activities after saving.
    navigate("/activities");
  };

  return (
    <div className="add-field-page">

      <section className="add-field-header">
        <div>
          <div className="add-field-label">
            EDIT ACTIVITY
          </div>

          <h1>
            Update your
            <span>activity.</span>
          </h1>

          <p>
            Update the details of a recorded farming
            activity whenever needed.
          </p>
        </div>

        <button
          className="back-fields-button"
          onClick={() => navigate("/activities")}
        >
          ← Activities
        </button>
      </section>


      <section className="add-field-content">

        <div className="form-intro">
          <span>ACTIVITY DETAILS</span>

          <h2>
            Update farming record
          </h2>
        </div>


        <form
          className="add-field-form"
          onSubmit={handleSubmit}
        >

          {/* FIELD */}

          <div className="form-field full-field">

            <label htmlFor="field">
              Field
            </label>

            <select
              id="field"
              defaultValue="Main Field"
              required
            >
              <option value="Main Field">
                Main Field
              </option>

              <option value="Vegetable Field">
                Vegetable Field
              </option>
            </select>

          </div>


          {/* ACTIVITY TYPE */}

          <div className="form-field">

            <label htmlFor="activityType">
              Activity Type
            </label>

            <select
              id="activityType"
              defaultValue="Sowing"
              required
            >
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

          <div className="form-field">

            <label htmlFor="date">
              Date
            </label>

            <input
              id="date"
              type="date"
              defaultValue="2026-09-15"
              required
            />

          </div>


          {/* NOTES */}

          <div className="form-field full-field">

            <label htmlFor="notes">
              Notes
            </label>

            <textarea
              id="notes"
              rows="5"
              defaultValue="Wheat was sown in the Main Field."
              placeholder="Add notes about this activity"
            ></textarea>

          </div>


          {/* ACTIONS */}

          <div className="add-field-actions">

            <button
              type="button"
              className="cancel-field-button"
              onClick={() => navigate("/activities")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-field-button"
            >
              Save Changes →
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default EditActivity;
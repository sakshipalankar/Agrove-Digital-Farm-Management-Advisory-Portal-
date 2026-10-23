import { useNavigate } from "react-router-dom";

function AddField() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/fields");
  };

  return (
    <div className="add-field-page">

      {/* HEADER */}
      <section className="add-field-header">
        <div>
          <div className="add-field-label">
            FIELD REGISTRATION
          </div>

          <h1>
            Add a new
            <span>field.</span>
          </h1>

          <p>
            Enter the basic details of your field to keep
            your farm records organized.
          </p>
        </div>

        <button
          className="back-fields-button"
          onClick={() => navigate("/fields")}
        >
          ← My Fields
        </button>
      </section>


      {/* FORM AREA */}
      <section className="add-field-content">

        <div className="form-intro">
          <span>FIELD DETAILS</span>
          <h2>Tell us about this field</h2>
        </div>


        <form
          className="add-field-form"
          onSubmit={handleSubmit}
        >

          {/* FIELD NAME */}
          <div className="form-field full-field">

            <label htmlFor="fieldName">
              Field Name
            </label>

            <input
              id="fieldName"
              type="text"
              placeholder="e.g. Main Field"
              required
            />

          </div>


          {/* AREA */}
          <div className="form-field">

            <label htmlFor="area">
              Area
            </label>

            <div className="input-with-unit">
              <input
                id="area"
                type="number"
                step="0.1"
                min="0"
                placeholder="e.g. 2.5"
                required
              />

              <span>
                hectares
              </span>
            </div>

          </div>


          {/* MAIN CROP */}
          <div className="form-field">

            <label htmlFor="crop">
              Main Crop
            </label>

            <input
              id="crop"
              type="text"
              placeholder="e.g. Wheat"
              required
            />

          </div>


          {/* SOIL TYPE */}
          <div className="form-field full-field">

            <label htmlFor="soil">
              Soil Type
            </label>

            <select
              id="soil"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select soil type
              </option>

              <option value="Black Soil">
                Black Soil
              </option>

              <option value="Alluvial Soil">
                Alluvial Soil
              </option>

              <option value="Red Soil">
                Red Soil
              </option>

              <option value="Laterite Soil">
                Laterite Soil
              </option>

              <option value="Sandy Soil">
                Sandy Soil
              </option>

              <option value="Other">
                Other
              </option>
            </select>

          </div>


          {/* ACTIONS */}
          <div className="add-field-actions">

            <button
              type="button"
              className="cancel-field-button"
              onClick={() => navigate("/fields")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-field-button"
            >
              Save Field →
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default AddField;
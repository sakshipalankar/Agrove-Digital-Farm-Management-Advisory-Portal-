import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getFieldById, updateField } from "../services/storage";

function EditField() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const field = getFieldById(id);

  const [name, setName] = useState(field?.name ?? "");
  const [area, setArea] = useState(field?.area ?? "");
  const [crop, setCrop] = useState(field?.crop ?? "");
  const [soil, setSoil] = useState(field?.soil ?? "Black Soil");

  if (!field) {
    return (
      <div className="add-field-page">
        <section className="add-field-content">
          <div className="form-intro">
            <span>EDIT FIELD</span>
            <h2>Field not found</h2>
          </div>
          <button
            className="back-fields-button"
            onClick={() => navigate("/fields")}
          >
            ← My Fields
          </button>
        </section>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanCrop = crop.trim();
    const formattedCrop =
      cleanCrop.charAt(0).toUpperCase() + cleanCrop.slice(1).toLowerCase();

    updateField(id, {
      name: name.trim(),
      area: Number(area),
      crop: formattedCrop,
      soil,
    });

    navigate("/fields");
  };

  return (
    <div className="add-field-page">

      <section className="add-field-header">
        <div>
          <div className="add-field-label">
            EDIT FIELD
          </div>

          <h1>
            Update your
            <span>field.</span>
          </h1>

          <p>
            Update the basic details of your field
            whenever your farm records change.
          </p>
        </div>

        <button
          className="back-fields-button"
          onClick={() => navigate("/fields")}
        >
          ← My Fields
        </button>
      </section>


      <section className="add-field-content">

        <div className="form-intro">
          <span>FIELD DETAILS</span>

          <h2>
            Update {field.name}
          </h2>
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
              value={name}
              onChange={(e) => setName(e.target.value)}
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
                value={area}
                onChange={(e) => setArea(e.target.value)}
                required
              />

              <span>
                hectares
              </span>

            </div>

          </div>


          {/* CROP */}

          <div className="form-field">

            <label htmlFor="crop">
              Main Crop
            </label>

            <input
              id="crop"
              type="text"
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              required
            />

          </div>


          {/* SOIL */}

          <div className="form-field full-field">

            <label htmlFor="soil">
              Soil Type
            </label>

            <select
              id="soil"
              value={soil}
              onChange={(e) => setSoil(e.target.value)}
              required
            >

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
              Save Changes →
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default EditField;
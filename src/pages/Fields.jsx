import { useNavigate } from "react-router-dom";
import { getFields } from "../services/storage";

function Fields() {
  const navigate = useNavigate();

  const fields = getFields();
  const totalArea = fields.reduce((sum, f) => sum + Number(f.area), 0);
  const cropCount = new Set(fields.map((f) => f.crop)).size;

  return (
    <div className="fields-page">

      {/* PAGE HEADER */}
      <section className="fields-header">

        <div>
          <div className="fields-label">
            MY FIELDS
          </div>

          <h1>
            Your fields,
            <span>all in one place.</span>
          </h1>

          <p>
            Keep your field details organized and easily accessible
            throughout the farming season.
          </p>
        </div>

        <button
          className="fields-add-button"
         onClick={() => navigate(`/edit-field?id=${field.id}`)}
        >
          + Add New Field
        </button>

      </section>


      {/* FIELD SUMMARY */}
      <section className="fields-summary">

        <div className="summary-item summary-green">
          <span>REGISTERED FIELDS</span>
          <strong>{fields.length}</strong>
        </div>

        <div className="summary-item summary-blue">
          <span>TOTAL AREA</span>
          <strong>{totalArea.toFixed(1)} <small>ha</small></strong>
        </div>

        <div className="summary-item summary-orange">
          <span>CURRENT CROPS</span>
          <strong>{cropCount}</strong>
        </div>

      </section>


      {/* FIELD LIST */}
      <section className="fields-list-section">

        <div className="fields-list-heading">

          <div>
            <div className="fields-list-label">
              REGISTERED FIELDS
            </div>

            <h2>
              Farm Overview
            </h2>
          </div>

          <span className="field-count">
            {fields.length} {fields.length === 1 ? "field" : "fields"}
          </span>

        </div>


        <div className="fields-grid">

          {fields.map((field, index) => (
            <article className="field-large-card" key={field.id}>

              <div className="field-card-top">

                <div
                  className={`field-color-tag ${
                    index % 2 === 0 ? "tag-olive" : "tag-blue"
                  }`}
                ></div>

                <div className="field-card-title">

                  <span>
                    FIELD {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>
                    {field.name}
                  </h3>

                </div>

                <button
                  className="field-menu-button"
                  onClick={() => navigate("/edit-field")}
                >
                  Edit
                </button>

              </div>


              <div className="field-card-crop">
                <strong>
                  {field.crop}
                </strong>

                <span>
                  Main crop
                </span>
              </div>


              <div className="field-info-grid">

                <div>
                  <span>
                    AREA
                  </span>

                  <strong>
                    {field.area} ha
                  </strong>
                </div>

                <div>
                  <span>
                    SOIL TYPE
                  </span>

                  <strong>
                    {field.soil}
                  </strong>
                </div>

              </div>


              <div className="field-card-footer">

                <button
                  onClick={() => navigate(`/field-details?id=${field.id}`)}
                  className="field-details-button"
                >
                  View Field Details
                  <span>→</span>
                </button>

              </div>

            </article>
          ))}

        </div>


        {/* ADD FIELD */}
        <button
          className="empty-add-field"
          onClick={() => navigate("/add-field")}
        >
          <span>+</span>
          Add another field
        </button>

      </section>

    </div>
  );
}

export default Fields;
import { useNavigate } from "react-router-dom";

function Fields() {
  const navigate = useNavigate();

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
          onClick={() => navigate("/add-field")}
        >
          + Add New Field
        </button>

      </section>


      {/* FIELD SUMMARY */}
      <section className="fields-summary">

        <div className="summary-item summary-green">
          <span>REGISTERED FIELDS</span>
          <strong>2</strong>
        </div>

        <div className="summary-item summary-blue">
          <span>TOTAL AREA</span>
          <strong>4.0 <small>ha</small></strong>
        </div>

        <div className="summary-item summary-orange">
          <span>CURRENT CROPS</span>
          <strong>2</strong>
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
            2 fields
          </span>

        </div>


        <div className="fields-grid">

          {/* MAIN FIELD */}
          <article className="field-large-card">

            <div className="field-card-top">

              <div className="field-color-tag tag-olive"></div>

              <div className="field-card-title">

                <span>
                  FIELD 01
                </span>

                <h3>
                  Main Field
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
                Wheat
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
                  2.5 ha
                </strong>
              </div>

              <div>
                <span>
                  SOIL TYPE
                </span>

                <strong>
                  Black Soil
                </strong>
              </div>

            </div>


            <div className="field-card-footer">

              <button
                onClick={() => navigate("/field-details")}
                className="field-details-button"
              >
                View Field Details
                <span>→</span>
              </button>

            </div>

          </article>


          {/* VEGETABLE FIELD */}
          <article className="field-large-card">

            <div className="field-card-top">

              <div className="field-color-tag tag-blue"></div>

              <div className="field-card-title">

                <span>
                  FIELD 02
                </span>

                <h3>
                  Vegetable Field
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
                Tomato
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
                  1.5 ha
                </strong>
              </div>

              <div>
                <span>
                  SOIL TYPE
                </span>

                <strong>
                  Alluvial Soil
                </strong>
              </div>

            </div>


            <div className="field-card-footer">

              <button
                onClick={() => navigate("/field-details")}
                className="field-details-button"
              >
                View Field Details
                <span>→</span>
              </button>

            </div>

          </article>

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
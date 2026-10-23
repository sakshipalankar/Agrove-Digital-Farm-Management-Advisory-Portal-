import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="new-dashboard">

      {/* ================= HERO ================= */}

      <section className="dashboard-hero">

        <div className="hero-heading">

          <div className="dashboard-label">
            DASHBOARD
          </div>

          <h1>
            Your farm,
            <span>better organized.</span>
          </h1>

          <p>
            Manage your fields and keep track of your farming
            activities in one organized space.
          </p>

        </div>

        <button
          className="hero-add-button"
          onClick={() => navigate("/add-field")}
        >
          + Add Field
        </button>

      </section>


      {/* ================= MAIN GRID ================= */}

      <section className="dashboard-main-grid">

        {/* -------- MY FIELDS -------- */}

        <div className="dashboard-card fields-card">

          <div className="dashboard-card-heading">

            <div>
              <div className="card-label">
                MY FIELDS
              </div>

              <h2>
                Field Overview
              </h2>
            </div>

            <button
              className="card-link"
              onClick={() => navigate("/fields")}
            >
              View all →
            </button>

          </div>


          <div className="field-items">

            {/* FIELD 1 */}

            <div className="field-item">

              <div className="field-accent accent-olive"></div>

              <div className="field-information">

                <h3>
                  Main Field
                </h3>

                <p>
                  Wheat
                  <span>•</span>
                  Black Soil
                </p>

                <div className="field-details">

                  <span>
                    <b>AREA</b>
                    2.5 hectares
                  </span>

                  <span>
                    <b>CROP</b>
                    Wheat
                  </span>

                  <span>
                    <b>SOIL</b>
                    Black Soil
                  </span>

                </div>

              </div>

              <div className="field-size">
                <strong>2.5</strong>
                <span>hectares</span>
              </div>

              <button
                className="field-arrow"
                onClick={() => navigate("/fields")}
              >
                →
              </button>

            </div>


            {/* FIELD 2 */}

            <div className="field-item">

              <div className="field-accent accent-blue"></div>

              <div className="field-information">

                <h3>
                  Vegetable Field
                </h3>

                <p>
                  Tomato
                  <span>•</span>
                  Alluvial Soil
                </p>

                <div className="field-details">

                  <span>
                    <b>AREA</b>
                    1.5 hectares
                  </span>

                  <span>
                    <b>CROP</b>
                    Tomato
                  </span>

                  <span>
                    <b>SOIL</b>
                    Alluvial
                  </span>

                </div>

              </div>

              <div className="field-size">
                <strong>1.5</strong>
                <span>hectares</span>
              </div>

              <button
                className="field-arrow"
                onClick={() => navigate("/fields")}
              >
                →
              </button>

            </div>

          </div>

        </div>


        {/* -------- CROP AREA -------- */}

        <div className="dashboard-card crop-card">

          <div className="dashboard-card-heading">

            <div>
              <div className="card-label">
                CROP AREA
              </div>

              <h2>
                Area by Crop
              </h2>
            </div>

          </div>


          <div className="crop-content">

            <div className="crop-circle">

              <div className="crop-circle-inner">

                <strong>
                  4.0
                </strong>

                <span>
                  total hectares
                </span>

              </div>

            </div>


            <div className="crop-legend">

              <div className="crop-legend-item">

                <div className="legend-name">
                  <span className="legend-dot wheat-dot"></span>
                  Wheat
                </div>

                <div>
                  <strong>2.5 ha</strong>
                  <small>62.5%</small>
                </div>

              </div>


              <div className="crop-legend-item">

                <div className="legend-name">
                  <span className="legend-dot tomato-dot"></span>
                  Tomato
                </div>

                <div>
                  <strong>1.5 ha</strong>
                  <small>37.5%</small>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= ACTIVITIES ================= */}

      <section className="dashboard-card activities-card">

        <div className="activities-top">

          <div>
            <div className="card-label">
              RECENT ACTIVITY
            </div>

            <h2>
              Farming Records
            </h2>
          </div>

          <button
            className="card-link"
            onClick={() => navigate("/activities")}
          >
            View all →
          </button>

        </div>


        <div className="activity-table">

          <div className="activity-heading-row">

            <span>
              DATE
            </span>

            <span>
              ACTIVITY
            </span>

            <span>
              FIELD
            </span>

            <span>
              TYPE
            </span>

          </div>


          <div className="activity-row">

            <div className="activity-date">
              <strong>15</strong>
              <span>SEP 2026</span>
            </div>

            <div className="activity-name">
              Wheat sowing
            </div>

            <div className="activity-field-name">
              Main Field
            </div>

            <div>
              <span className="activity-pill pill-green">
                SOWING
              </span>
            </div>

          </div>


          <div className="activity-row">

            <div className="activity-date">
              <strong>12</strong>
              <span>SEP 2026</span>
            </div>

            <div className="activity-name">
              Field irrigation
            </div>

            <div className="activity-field-name">
              Main Field
            </div>

            <div>
              <span className="activity-pill pill-blue">
                IRRIGATION
              </span>
            </div>

          </div>

        </div>


        <button
          className="record-activity-button"
          onClick={() => navigate("/add-activity")}
        >
          + Record Activity
        </button>

      </section>


      {/* ================= BOTTOM ================= */}

      <section className="dashboard-bottom">

        <div className="bottom-message">

          <div className="card-label">
            YOUR FARM SPACE
          </div>

          <h2>
            Keep your farm
            <span>clear and organized.</span>
          </h2>

          <p>
            Your fields and activities stay together in one place,
            making everyday farm records easier to manage.
          </p>

        </div>


        <div className="bottom-summary">

          <div>
            <strong>2</strong>
            <span>Fields</span>
          </div>

          <div>
            <strong>4.0</strong>
            <span>Hectares</span>
          </div>

          <div>
            <strong>2</strong>
            <span>Activities</span>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;
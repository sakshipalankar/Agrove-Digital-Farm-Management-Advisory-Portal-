import { useNavigate } from "react-router-dom";

function Timeline() {
  const navigate = useNavigate();

  const activities = [
    {
      id: 1,
      day: "15",
      month: "SEP",
      year: "2026",
      type: "SOWING",
      typeClass: "timeline-sowing",
      title: "Wheat sowing",
      field: "Main Field",
      notes: "Wheat seeds were sown in the main field.",
    },
    {
      id: 2,
      day: "12",
      month: "SEP",
      year: "2026",
      type: "IRRIGATION",
      typeClass: "timeline-irrigation",
      title: "Field irrigation",
      field: "Main Field",
      notes: "Irrigation was completed for the wheat crop.",
    },
    {
      id: 3,
      day: "08",
      month: "SEP",
      year: "2026",
      type: "FERTILISER",
      typeClass: "timeline-fertiliser",
      title: "Fertiliser application",
      field: "Vegetable Field",
      notes: "Fertiliser was applied to the vegetable field.",
    },
  ];

  return (
    <div className="timeline-page">

      <section className="timeline-header">

        <div>
          <div className="timeline-label">
            FARM TIMELINE
          </div>

          <h1>
            Your farming journey,
            <span>in one timeline.</span>
          </h1>

          <p>
            View your farming activities in chronological order
            throughout the season.
          </p>
        </div>

        <button
          className="timeline-add-button"
          onClick={() => navigate("/add-activity")}
        >
          + Add Activity
        </button>

      </section>


      <section className="timeline-main">

        <div className="timeline-main-heading">

          <div>
            <span>SEASONAL RECORD</span>
            <h2>Activity timeline</h2>
          </div>

          <button
            className="timeline-view-button"
            onClick={() => navigate("/activities")}
          >
            View Activities →
          </button>

        </div>


        <div className="timeline-list">

          {activities.map((activity) => (

            <article
              className="timeline-item"
              key={activity.id}
            >

              <div className="timeline-date">

                <strong>{activity.day}</strong>

                <span>
                  {activity.month}
                  <br />
                  {activity.year}
                </span>

              </div>


              <div className="timeline-line-area">

                <div className="timeline-dot"></div>

                <div className="timeline-connector"></div>

              </div>


              <div className="timeline-activity">

                <div className="timeline-activity-top">

                  <div>
                    <span
                      className={`timeline-type ${activity.typeClass}`}
                    >
                      {activity.type}
                    </span>

                    <h3>
                      {activity.title}
                    </h3>
                  </div>

                  <span className="timeline-field">
                    {activity.field}
                  </span>

                </div>


                <div className="timeline-notes">

                  <span>NOTES</span>

                  <p>
                    {activity.notes}
                  </p>

                </div>

              </div>

            </article>

          ))}

        </div>


        <div className="timeline-bottom">

          <div>
            <span>KEEP YOUR RECORDS UPDATED</span>

            <h2>
              Every activity becomes
              <span>part of your farm story.</span>
            </h2>
          </div>

          <button
            onClick={() => navigate("/add-activity")}
          >
            + Record Activity
          </button>

        </div>

      </section>

    </div>
  );
}

export default Timeline;
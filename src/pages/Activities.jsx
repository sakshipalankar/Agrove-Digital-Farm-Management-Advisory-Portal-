import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Activities() {
  const navigate = useNavigate();

  const [activities, setActivities] = useState([
    {
      id: 1,
      day: "15",
      date: "SEP 2026",
      type: "SOWING",
      typeClass: "activity-sowing",
      title: "Wheat sowing",
      field: "Main Field",
      fullDate: "15 September 2026",
      notes: "Wheat seeds were sown in the main field.",
    },
    {
      id: 2,
      day: "12",
      date: "SEP 2026",
      type: "IRRIGATION",
      typeClass: "activity-irrigation",
      title: "Field irrigation",
      field: "Main Field",
      fullDate: "12 September 2026",
      notes: "Irrigation was completed for the wheat crop.",
    },
  ]);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this activity?"
    );

    if (confirmDelete) {
      setActivities(
        activities.filter((activity) => activity.id !== id)
      );
    }
  };

  return (
    <div className="activities-page">

      <section className="activities-header">
        <div>
          <div className="activities-label">
            FARM ACTIVITIES
          </div>

          <h1>
            Your activities,
            <span>kept organized.</span>
          </h1>

          <p>
            Record and manage the farming activities
            carried out across your fields.
          </p>
        </div>

        <button
          className="activities-add-button"
          onClick={() => navigate("/add-activity")}
        >
          + Add Activity
        </button>
      </section>

      <section className="activities-main">

        <div className="activities-main-heading">
          <div>
            <span>ACTIVITY RECORDS</span>
            <h2>Recent activities</h2>
          </div>

          <div className="activities-count">
            {activities.length}{" "}
            {activities.length === 1 ? "record" : "records"}
          </div>
        </div>

        <div className="activities-list">

          {activities.length === 0 ? (
            <div className="no-activities">
              <h3>No activities recorded</h3>
              <p>
                Add a farming activity to start your seasonal records.
              </p>

              <button
                onClick={() => navigate("/add-activity")}
              >
                + Add Activity
              </button>
            </div>
          ) : (
            activities.map((activity) => (
              <article
                className="activity-record"
                key={activity.id}
              >

                <div className="activity-date-block">
                  <strong>{activity.day}</strong>
                  <span>{activity.date}</span>
                </div>

                <div className="activity-record-content">

                  <div className="activity-record-heading">

                    <div>
                      <span
                        className={`activity-type ${activity.typeClass}`}
                      >
                        {activity.type}
                      </span>

                      <h3>{activity.title}</h3>
                    </div>

                    <div className="activity-record-actions">

                      <button
                        className="activity-edit-button"
                        onClick={() =>
                          navigate("/edit-activity")
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="activity-delete-button"
                        onClick={() =>
                          handleDelete(activity.id)
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                  <div className="activity-record-details">

                    <div>
                      <span>FIELD</span>
                      <strong>{activity.field}</strong>
                    </div>

                    <div>
                      <span>DATE</span>
                      <strong>{activity.fullDate}</strong>
                    </div>

                  </div>

                  <div className="activity-notes">
                    <span>NOTES</span>

                    <p>
                      {activity.notes}
                    </p>
                  </div>

                </div>

              </article>
            ))
          )}

        </div>

        {activities.length > 0 && (
          <div className="activities-bottom">

            <p>
              Keep recording your farming activities to maintain
              an organized seasonal record.
            </p>

            <button
              className="activities-bottom-button"
              onClick={() => navigate("/add-activity")}
            >
              + Record New Activity
            </button>

          </div>
        )}

      </section>

    </div>
  );
}

export default Activities;
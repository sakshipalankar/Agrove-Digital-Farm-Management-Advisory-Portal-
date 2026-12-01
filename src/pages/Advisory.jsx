import { useState } from "react";
import { fieldsMock, advisoryData } from "../data/mockData";

function Advisory() {
  const fields = fieldsMock;
  const [fieldId, setFieldId] = useState(fields[0]?.id ?? "");

  const field = fields.find((f) => String(f.id) === String(fieldId));
  const tips = field
    ? advisoryData.filter(
        (a) => a.crop === field.crop && a.soil === field.soil
      )
    : [];

  return (
    <div className="advisory-page">

      <div className="advisory-header">
        <div>
          <div className="advisory-label">
            ADVISORY HUB
          </div>

          <h1>
            Crop Guidance
            <span>For Your Fields</span>
          </h1>

          <p>
            Tips matched to the crop and soil type of the field you choose.
          </p>
        </div>
      </div>


      <div className="advisory-main">

        <div className="advisory-main-heading">

          <div>
            <span>SELECTED FIELD</span>
            <h2>{field ? field.name : "No fields yet"}</h2>
          </div>

          <select
            className="advisory-select"
            aria-label="Select field"
            value={fieldId}
            onChange={(e) => setFieldId(e.target.value)}
          >
            {fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

        </div>


        {field && (
          <div className="advisory-tags">
            <span className="advisory-tag tag-crop">
              {field.crop.toUpperCase()}
            </span>
            <span className="advisory-tag tag-soil">
              {field.soil.toUpperCase()}
            </span>
          </div>
        )}


        <div className="advisory-list">
          {tips.length === 0 ? (
            <p className="advisory-empty">
              No guidance available yet for this crop and soil type.
            </p>
          ) : (
            tips.map((t) => (
              <article className="advisory-card" key={t.title}>
                {t.img && <img src={t.img} alt={t.title} />}
                <div className="advisory-card-body">
                  <span className="advisory-card-label">{t.category}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </article>
            ))
          )}
        </div>

      </div>

    </div>
  );
}

export default Advisory;
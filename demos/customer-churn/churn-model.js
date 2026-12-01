/*
 * Browser-native inference for the customer-churn-tensorflow project.
 *
 * Faithful pure-JS port of the published pipeline (no TensorFlow, no backend):
 *   raw 19-feature record
 *     -> numeric median imputation + standardization (scaler fitted on train split only)
 *     -> one-hot encoding for 15 categoricals (unknown categories ignored, most-frequent fallback for missing)
 *     -> Dense(64, relu) -> BatchNormalization -> Dropout(inactive) -> Dense(32, relu) -> Dropout(inactive) -> Dense(1, sigmoid)
 *     -> churn probability; decision at the validation-tuned threshold (0.575).
 *
 * The weights + fitted preprocessing live in model.json, exported from the
 * project's own `python -m src.train` artifacts (seed 42, regularized variant).
 * Source: https://github.com/roshanpharoah/customer-churn-tensorflow
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ChurnModel = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const NUMERIC_MISSING = (value) => {
    if (value === null || value === undefined || value === "" || typeof value === "boolean") return true;
    const number = Number(value);
    return !Number.isFinite(number);
  };

  function encode(model, record) {
    const vector = [];
    const numeric = model.numeric_features;
    for (let index = 0; index < numeric.length; index += 1) {
      const raw = record[numeric[index]];
      let value;
      if (NUMERIC_MISSING(raw)) value = model.numeric_imputer_median[index];
      else value = Number(raw);
      vector.push((value - model.scaler_mean[index]) / model.scaler_scale[index]);
    }
    const categorical = model.categorical_features;
    for (let index = 0; index < categorical.length; index += 1) {
      const raw = record[categorical[index]];
      let value = raw;
      // scikit-learn SimpleImputer replaces missing values (null/undefined/NaN) with most_frequent.
      if (value === null || value === undefined || (typeof value === "number" && Number.isNaN(value))) {
        value = model.categorical_imputer_most_frequent[index];
      }
      const text = String(value);
      const categories = model.categorical_categories[index];
      for (let slot = 0; slot < categories.length; slot += 1) {
        vector.push(text === categories[slot] ? 1 : 0); // handle_unknown="ignore"
      }
    }
    return vector;
  }

  const sigmoid = (value) => 1 / (1 + Math.exp(-value));

  function forward(model, vector) {
    let x = vector.slice();
    for (const layer of model.layers) {
      if (layer.type === "dense") {
        const kernel = layer.kernel;
        const width = kernel[0].length;
        const out = new Array(width).fill(0);
        for (let column = 0; column < width; column += 1) {
          let acc = layer.bias[column];
          for (let row = 0; row < x.length; row += 1) acc += x[row] * kernel[row][column];
          out[column] = acc;
        }
        if (layer.activation === "relu") x = out.map((v) => (v > 0 ? v : 0));
        else if (layer.activation === "sigmoid") x = out.map(sigmoid);
        else x = out; // linear
      } else if (layer.type === "batch_norm") {
        x = x.map((value, index) => {
          const scaled = (value - layer.moving_mean[index]) / Math.sqrt(layer.moving_variance[index] + layer.epsilon);
          return layer.gamma[index] * scaled + layer.beta[index];
        });
      }
      // dropout layers are inference-time no-ops and are not exported
    }
    return x;
  }

  /* Score one customer record -> { churn_probability, predicted_churn, predicted_label, threshold, model_variant }. */
  function predict(model, record) {
    const probability = forward(model, encode(model, record))[0];
    const threshold = model.threshold;
    const predictedChurn = probability >= threshold;
    return {
      churn_probability: probability,
      predicted_churn: predictedChurn,
      predicted_label: predictedChurn ? "Churn" : "No Churn",
      threshold,
      model_variant: model.model_variant || "unknown",
    };
  }

  /* Transparent rule-based retention ideas (ported verbatim from the project's web UI). Not proof of cause. */
  function retentionSuggestions(data) {
    const suggestions = [];
    if (data.Contract === "Month-to-month") {
      suggestions.push("Review a one- or two-year contract offer and explain the value clearly.");
    }
    if (data.InternetService !== "No" && data.OnlineSecurity === "No") {
      suggestions.push("Check whether online security is available and help the customer enable it.");
    }
    if (data.InternetService !== "No" && data.OnlineBackup === "No") {
      suggestions.push("Check whether online backup is available; it can reduce service disruption concerns.");
    }
    if (data.InternetService !== "No" && data.TechSupport === "No") {
      suggestions.push("Offer faster tech support or a simple help channel for setup and issues.");
    }
    if (data.PaperlessBilling === "Yes" && data.PaymentMethod === "Electronic check") {
      suggestions.push("Consider making payment automatic to reduce billing friction.");
    }
    if (Number(data.tenure) <= 6) {
      suggestions.push("Prioritize onboarding; new customers may not yet see the value.");
    }
    if (Number(data.MonthlyCharges) >= 80) {
      suggestions.push("Review value for money and whether the customer is using paid services.");
    }
    if (suggestions.length === 0) {
      suggestions.push("No obvious rule-based flag. Keep monitoring tenure, contract, support, and payment changes.");
    }
    return suggestions;
  }

  return { encode, forward, predict, retentionSuggestions };
});

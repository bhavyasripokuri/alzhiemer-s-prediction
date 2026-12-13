
import { useRef, useState } from "react";
import "./App.css";

const CLASS_INFO = {
  MildDemented: {
    title: "Mild Demented",
    stage: "Mild-stage category",
    description:
      "This category corresponds to the mild-dementia label in the dataset. People experiencing cognitive changes may notice difficulties with memory, reasoning, or familiar daily activities. An MRI classification alone cannot establish whether these changes are present or determine their cause.",
    care: [
      "Discuss memory or thinking concerns with a qualified healthcare professional.",
      "Use calendars, reminders, and consistent routines to support everyday activities.",
      "Maintain social connections, suitable physical activity, and regular follow-up appointments.",
    ],
  },
  ModerateDemented: {
    title: "Moderate Demented",
    stage: "Moderate-stage category",
    description:
      "This category corresponds to the moderate-dementia label in the dataset. In general, people with more significant cognitive difficulties may require additional support with everyday activities, communication, routines, and safety.",
    care: [
      "Seek professional guidance about symptoms, care options, and individual support needs.",
      "Keep everyday environments familiar, organised, and safe.",
      "Care partners may benefit from caregiver education, support services, and respite opportunities.",
    ],
  },
  NonDemented: {
    title: "Non-Demented",
    stage: "Non-demented dataset category",
    description:
      "The model assigned this image to the non-demented category represented in its training dataset. This prediction does not rule out Alzheimer's disease or another medical condition, and it cannot explain symptoms on its own.",
    care: [
      "Maintain healthy routines, including regular sleep, physical activity, and social engagement.",
      "Discuss persistent memory or thinking concerns with a healthcare professional.",
      "Continue routine healthcare and follow recommendations appropriate to the individual.",
    ],
  },
  VeryMildDemented: {
    title: "Very Mild Demented",
    stage: "Very-mild-stage category",
    description:
      "This category corresponds to the very-mild-dementia label in the dataset. Subtle changes in memory or thinking may occur for many reasons. A clinician must evaluate the person's symptoms and medical history to understand their significance.",
    care: [
      "Discuss ongoing memory or thinking changes with a qualified healthcare professional.",
      "Use simple reminders, calendars, labels, and consistent routines when helpful.",
      "Encourage meaningful activities, social interaction, and appropriate follow-up care.",
    ],
  },
};

function BrainMark({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M23 8c-4-5-12-1-11 5-6 1-8 9-4 13-3 6 1 12 7 12h8V8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 8c4-5 12-1 11 5 6 1 8 9 4 13 3 6-1 12-7 12h-8V8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 14c5 0 5 5 1 7m-5 2c5-2 8 2 5 5m7-15c-4 0-5 4-2 6m-2 9c4-1 5 2 4 5m10-19c-5 0-5 5-1 7m5 2c-5-2-8 2-5 5m-7-15c4 0 5 4 2 6m2 9c-4-1-5 2-4 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M24 5v38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 16V4m0 0L7 9m5-5 5 5M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NeuronBackground() {
  const nodes = [
    [20, 130], [135, 190], [220, 100], [330, 165],
    [410, 80], [520, 145], [160, 310], [285, 350],
    [245, 25], [430, 250], [535, 220], [1040, 80],
    [1130, 155], [1245, 105], [1360, 185], [1100, 285],
    [1220, 345], [1280, 25], [1320, 420], [1410, 360],
    [55, 650], [155, 590], [255, 680], [355, 610],
    [455, 700], [175, 480], [290, 455], [1000, 690],
    [1095, 610], [1205, 680], [1300, 600], [1410, 660],
    [1080, 500], [1190, 455],
  ];

  return (
    <svg
      className="neuron-background"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g className="neuron-lines">
        <path d="M20 130 135 190 220 100 330 165 410 80 520 145" />
        <path d="M135 190 160 310 285 350 330 165" />
        <path d="M220 100 245 25M330 165 430 250 535 220" />
        <path d="M1040 80 1130 155 1245 105 1360 185" />
        <path d="M1130 155 1100 285 1220 345 1360 185" />
        <path d="M1245 105 1280 25M1220 345 1320 420 1410 360" />
        <path d="M55 650 155 590 255 680 355 610 455 700" />
        <path d="M155 590 175 480 290 455 355 610" />
        <path d="M1000 690 1095 610 1205 680 1300 600 1410 660" />
        <path d="M1095 610 1080 500 1190 455 1300 600" />
      </g>

      <g className="neuron-nodes">
        {nodes.map(([cx, cy], index) => (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r={index % 4 === 0 ? 3.5 : 2.2}
          />
        ))}
      </g>
    </svg>
  );
}

function Header({ onHome, onAnalyze, page }) {
  return (
    <header className="site-header">
      <button
        className="brand"
        type="button"
        onClick={onHome}
        aria-label="NeuroVision home"
      >
        <span className="brand-icon">
          <BrainMark size={31} />
        </span>
        <span>
          Neuro<span className="brand-accent">Vision</span>
        </span>
      </button>

      <nav className="navigation" aria-label="Main navigation">
        <button
          className={page === "home" ? "nav-link active" : "nav-link"}
          onClick={onHome}
        >
          Home
        </button>
        <button
          className={page === "analysis" ? "nav-link active" : "nav-link"}
          onClick={onAnalyze}
        >
          MRI Analysis
        </button>
      </nav>

      <button className="header-cta" type="button" onClick={onAnalyze}>
        Analyze MRI <span aria-hidden="true">↗</span>
      </button>
    </header>
  );
}

function BrainArtwork() {
  return (
    <div className="brain-artwork" aria-hidden="true">
      <div className="brain-orbit orbit-one" />
      <div className="brain-orbit orbit-two" />
      <div className="brain-orbit orbit-three" />
      <div className="brain-glow" />

      <div className="brain-artwork-icon">
        <BrainMark size={190} />
      </div>

      <div className="floating-tag tag-top">
        <span className="status-dot" />
        MRI image analysis
      </div>

      <div className="floating-tag tag-bottom">
        <span className="tag-symbol">⌁</span>
        Four dataset categories
      </div>

      <div className="artwork-caption">
        <span>NEUROIMAGING</span>
        <span className="caption-line" />
        <span>150 × 150 PX INPUT</span>
      </div>
    </div>
  );
}

function Welcome({ onAnalyze }) {
  return (
    <main id="home">
      <section className="hero page-container">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            BRAIN HEALTH · MRI CLASSIFICATION
          </div>

          <h1>
            Understanding
            <br />
            the brain,{" "}
            <span className="gradient-text">one scan at a time.</span>
          </h1>

          <p className="hero-description">
            NeuroVision is an AI-powered research project that explores
            Alzheimer's disease stage classification from brain MRI images
            using a custom Convolutional Neural Network (CNN). It combines
            image preprocessing, deep learning, and a web interface to make
            model predictions easier to explore.
          </p>

          <div className="hero-actions">
            <button className="button-primary" onClick={onAnalyze}>
              <UploadIcon />
              Analyze an MRI
              <span className="button-arrow">↗</span>
            </button>

            <a className="button-secondary" href="#project">
              Explore the project
            </a>
          </div>
        </div>

        <BrainArtwork />
      </section>

      {/* ABOUT THE PROJECT */}
      <section className="project-section page-container" id="project">
        <div className="project-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            ABOUT THE PROJECT
          </div>

          <h2>Bringing deep learning to brain MRI analysis.</h2>

          <p>
            Alzheimer's disease can affect memory, thinking, and everyday
            activities. Medical imaging is one part of the broader clinical
            assessment healthcare professionals may use when evaluating
            neurological concerns.
          </p>

          <p>
            NeuroVision uses a custom-built Convolutional Neural Network to
            learn visual patterns from labelled MRI images. The model processes
            an uploaded image and assigns it to one of four categories
            represented in the training dataset.
          </p>

          <p>
            The application connects a React frontend to a Flask backend.
            When an image is submitted, the backend converts it to RGB, resizes
            it to 150 × 150 pixels, normalizes the pixel values, and passes it
            to the trained model for classification.
          </p>

          <p>
            This project demonstrates how computer vision and web development
            can work together to create an AI-based medical imaging prototype.
            Its predictions depend on the quality and limitations of the
            training dataset and model.
          </p>
        </div>

        <div className="project-details">
          <article className="detail-card">
            <span className="detail-number">01</span>
            <div>
              <h3>Image preprocessing</h3>
              <p>
                Uploaded images are converted to RGB, resized to the model's
                required dimensions, and normalized before prediction.
              </p>
            </div>
          </article>

          <article className="detail-card">
            <span className="detail-number">02</span>
            <div>
              <h3>Custom CNN architecture</h3>
              <p>
                Convolutional layers learn visual features from the training
                images. The resulting features are used to predict a dataset
                category.
              </p>
            </div>
          </article>

          <article className="detail-card">
            <span className="detail-number">03</span>
            <div>
              <h3>React and Flask integration</h3>
              <p>
                React handles the user interface and image upload, while Flask
                receives the image, runs the model, and returns the prediction.
              </p>
            </div>
          </article>

          <article className="detail-card">
            <span className="detail-number">04</span>
            <div>
              <h3>Four output categories</h3>
              <p>
                The trained model predicts Non-Demented, Very Mild Demented,
                Mild Demented, or Moderate Demented.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* WHY EARLY DIAGNOSIS MATTERS */}
      <section className="early-section page-container" id="early-diagnosis">
        <div className="early-intro">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            WHY EARLY DIAGNOSIS MATTERS
          </div>

          <h2>
            Earlier answers can make room for{" "}
            <span className="gradient-text">better planning.</span>
          </h2>

          <p>
            Alzheimer's disease and other causes of cognitive changes can
            affect people differently. Recognizing concerns early and seeking
            professional evaluation can help individuals and families
            understand what is happening and explore appropriate support.
          </p>
        </div>

        <div className="early-grid">
          <article className="early-card">
            <span className="early-icon">01</span>
            <h3>Recognize changes sooner</h3>
            <p>
              A timely medical assessment can investigate memory, thinking, or
              behavioural changes and consider possible causes, including
              conditions other than Alzheimer's.
            </p>
          </article>

          <article className="early-card">
            <span className="early-icon">02</span>
            <h3>Plan for the future</h3>
            <p>
              Early conversations can give individuals and families more time
              to discuss personal preferences, care needs, and future
              decisions.
            </p>
          </article>

          <article className="early-card">
            <span className="early-icon">03</span>
            <h3>Explore care and support</h3>
            <p>
              Healthcare professionals can explain available treatments,
              symptom management, support services, and strategies for daily
              living.
            </p>
          </article>

          <article className="early-card">
            <span className="early-icon">04</span>
            <h3>Support quality of life</h3>
            <p>
              With appropriate guidance, people and their care partners can
              work on daily routines, safety, meaningful activities, and
              emotional support.
            </p>
          </article>
        </div>

        <div className="early-note">
          <span className="note-symbol">✳</span>
          <p>
            <strong>Important to remember:</strong> not every memory concern
            means Alzheimer's disease. A qualified healthcare professional
            must assess symptoms and relevant medical information. NeuroVision
            is an educational research prototype and cannot diagnose or rule
            out a medical condition.
          </p>
        </div>
      </section>
    </main>
  );
}

function Analysis({ onBack }) {
  const fileInputRef = useRef(null);

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleFile(file) {
    setError("");
    setResult(null);

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please choose a JPG, PNG, or WebP image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Please choose an image smaller than 10 MB.");
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!patientName.trim()) {
      setError("Please enter the patient's name.");
      return;
    }

    if (!age || Number(age) < 1 || Number(age) > 120) {
      setError("Please enter an age between 1 and 120.");
      return;
    }

    if (!imageFile) {
      setError("Please upload an MRI image before continuing.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", imageFile);

      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Could not connect to the prediction server. Check that the Flask backend is running."
          : err.message || "Unable to analyze this image."
      );
    } finally {
      setLoading(false);
    }
  }

  const resultInfo = result
    ? CLASS_INFO[result.predicted_class]
    : null;

  return (
    <main className="analysis-page page-container" id="analysis">
      <button className="back-link" onClick={onBack}>
        ← Back to home
      </button>

      <div className="analysis-heading">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          NEUROVISION / IMAGE ANALYSIS
        </div>

        <h1>
          Brain MRI <span className="gradient-text">analysis.</span>
        </h1>

        <p>
          Add the required details and choose an image to view the model's
          predicted dataset category.
        </p>
      </div>

      <form className="analysis-layout" onSubmit={handleSubmit}>
        <section className="panel patient-panel">
          <div className="panel-heading">
            <span className="panel-number">01</span>
            <div>
              <h2>Patient information</h2>
              <p>Complete the required fields.</p>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="patientName">Patient name</label>
            <input
              id="patientName"
              name="patientName"
              type="text"
              value={patientName}
              onChange={(event) => setPatientName(event.target.value)}
              placeholder="Enter patient name"
              autoComplete="off"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              placeholder="Enter age"
              min="1"
              max="120"
              required
            />
          </div>
        </section>

        <section className="panel upload-panel">
          <div className="panel-heading">
            <span className="panel-number">02</span>
            <div>
              <h2>Upload brain MRI</h2>
              <p>Choose an image file.</p>
            </div>
          </div>

          <button
            type="button"
            className={`dropzone ${preview ? "has-preview" : ""}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleFile(event.dataTransfer.files?.[0]);
            }}
            aria-label="Choose or drop an MRI image"
          >
            {preview ? (
              <img
                className="image-preview"
                src={preview}
                alt="Selected image preview"
              />
            ) : (
              <>
                <span className="upload-icon">
                  <UploadIcon />
                </span>
                <strong>Drop your image here</strong>
                <span className="dropzone-secondary">
                  or click to browse files
                </span>
                <span className="file-types">
                  JPG, PNG, or WebP · Max 10 MB
                </span>
              </>
            )}
          </button>

          <input
            ref={fileInputRef}
            className="visually-hidden"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => handleFile(event.target.files?.[0])}
          />

          {imageFile && (
            <div className="selected-file">
              <span className="selected-file-icon">✓</span>
              <span className="selected-file-name">
                {imageFile.name}
              </span>

              <button
                type="button"
                className="remove-file"
                onClick={() => {
                  setImageFile(null);

                  if (preview) {
                    URL.revokeObjectURL(preview);
                  }

                  setPreview("");
                  setResult(null);

                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                }}
              >
                Remove
              </button>
            </div>
          )}
        </section>

        <section className="panel submit-panel">
          <div className="submit-copy">
            <span className="submit-symbol">
              <BrainMark size={28} />
            </span>

            <div>
              <h2>Ready to analyze?</h2>
              <p>
                Review the selected image and run the classification.
              </p>
            </div>
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button
            className="button-primary submit-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Analyzing image…" : "Analyze MRI"}
            {!loading && <span className="button-arrow">↗</span>}
          </button>
        </section>
      </form>

      {result && (
        <section className="panel result-panel" aria-live="polite">
          <div className="result-topline">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              MODEL OUTPUT
            </div>

            <span className="result-mark">
              <BrainMark size={30} />
            </span>
          </div>

          <h2 className="result-title">
            {resultInfo?.title || result.predicted_class}
          </h2>

          <p className="result-stage">
            {resultInfo?.stage || "Predicted dataset category"}
          </p>

          <p className="result-description">
            {resultInfo?.description ||
              "This is an automated dataset classification output. Discuss health concerns with a qualified healthcare professional."}
          </p>

          <div className="care-card">
            <div className="care-heading">
              <span className="care-icon">✳</span>
              <div>
                <h3>General care considerations</h3>
                <p>
                  Supportive points to discuss with a healthcare professional
                </p>
              </div>
            </div>

            {resultInfo ? (
              <ul className="care-list">
                {resultInfo.care.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            ) : (
              <p>
                Consider discussing this result and any symptoms with a
                qualified healthcare professional.
              </p>
            )}
          </div>

          <p className="result-footnote">
            An image classification result cannot confirm or exclude a medical
            condition. A qualified healthcare professional can interpret
            findings in context.
          </p>
        </section>
      )}
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home">
        <span className="brand-icon">
          <BrainMark size={25} />
        </span>
        <span>
          Neuro<span className="brand-accent">Vision</span>
        </span>
      </a>

      <span className="footer-copy">© 2026 NeuroVision</span>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  function navigateToAnalysis() {
    setPage("analysis");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateHome() {
    setPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <NeuronBackground />
      <div className="background-glow background-glow-one" />
      <div className="background-glow background-glow-two" />

      <Header
        onHome={navigateHome}
        onAnalyze={navigateToAnalysis}
        page={page}
      />

      {page === "home" ? (
        <Welcome onAnalyze={navigateToAnalysis} />
      ) : (
        <Analysis onBack={navigateHome} />
      )}

      <Footer />
    </div>
  );
}

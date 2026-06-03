"use client";

import { BedDouble, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

type AdmissionRow = {
  patient: string;
  type: "Planned" | "Emergency";
  doctor: string;
  status: string;
  bed: string;
  created: string;
  financial: string;
  snapshot: string;
  photoInitials: string;
  uhid: string;
  age: string;
  gender: string;
  mobile: string;
  abha: string;
  previousAdmissions: string;
  lastVisit: string;
  allergy: string;
  medicalCondition: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelationship: string;
};

const rows: AdmissionRow[] = [
  {
    patient: "Ravi Kumar",
    type: "Planned",
    doctor: "Dr Shah",
    status: "Financial",
    bed: "-",
    created: "10:15 AM",
    financial: "Insurance verification pending. Cashless summary awaiting approval.",
    snapshot: "Male, 54 years, planned orthopedic admission.",
    photoInitials: "RK",
    uhid: "UH12345",
    age: "62",
    gender: "Male",
    mobile: "9876543210",
    abha: "Linked",
    previousAdmissions: "2",
    lastVisit: "12 Jan 2026",
    allergy: "-",
    medicalCondition: "Hypertension, Diabetes",
    emergencyName: "Anil Kumar",
    emergencyPhone: "9988776655",
    emergencyRelationship: "Son"
  },
  {
    patient: "Priya S",
    type: "Planned",
    doctor: "Dr Mehta",
    status: "Bed Pending",
    bed: "-",
    created: "10:20 AM",
    financial: "Deposit received. Corporate plan pending confirmation.",
    snapshot: "Female, 38 years, planned gynae admission.",
    photoInitials: "PS",
    uhid: "UH12346",
    age: "38",
    gender: "Female",
    mobile: "9845012874",
    abha: "Linked",
    previousAdmissions: "1",
    lastVisit: "08 Jan 2026",
    allergy: "Penicillin",
    medicalCondition: "Anemia",
    emergencyName: "Suresh S",
    emergencyPhone: "9898989898",
    emergencyRelationship: "Husband"
  },
  {
    patient: "Unknown Male",
    type: "Emergency",
    doctor: "ER Team",
    status: "Triage",
    bed: "ER-02",
    created: "10:25 AM",
    financial: "Emergency hold. Financial review after stabilization.",
    snapshot: "Triage case moved directly from emergency desk.",
    photoInitials: "UM",
    uhid: "UH12347",
    age: "46",
    gender: "Male",
    mobile: "9922334455",
    abha: "Not linked",
    previousAdmissions: "0",
    lastVisit: "-",
    allergy: "-",
    medicalCondition: "Unknown at arrival",
    emergencyName: "Self",
    emergencyPhone: "0000000000",
    emergencyRelationship: "Self"
  },
  {
    patient: "Anand Rao",
    type: "Planned",
    doctor: "Dr Kumar",
    status: "Ready Admit",
    bed: "P-201",
    created: "10:30 AM",
    financial: "Approved for admission. Final signoff complete.",
    snapshot: "Male, 61 years, planned medical admission.",
    photoInitials: "AR",
    uhid: "UH12348",
    age: "61",
    gender: "Male",
    mobile: "9988112233",
    abha: "Linked",
    previousAdmissions: "3",
    lastVisit: "11 Jan 2026",
    allergy: "None",
    medicalCondition: "COPD",
    emergencyName: "Rita Rao",
    emergencyPhone: "9776655443",
    emergencyRelationship: "Wife"
  }
];

const plannedTabs = [
  "Patient Snapshot",
  "Admission Information",
  "Workflow Checklist",
  "Financial Panel",
  "Documents Panel",
  "Activity Timeline"
];

const emergencyTabs = [
  "Patient Snapshot",
  "Triage",
  "ER Bed Allocation",
  "ER Status",
  "Financial",
  "Convert to IPD"
];

const checklist = [
  { item: "Admission request verified", status: "Done" },
  { item: "Identity confirmed", status: "Done" },
  { item: "Financial route selected", status: "Pending" },
  { item: "Bed allocation prepared", status: "Pending" },
  { item: "Documents pending", status: "Pending" },
  { item: "Admit note ready", status: "Done" }
];

const timeline = [
  { time: "10:05", text: "Admission request received" },
  { time: "10:12", text: "Doctor note attached" },
  { time: "10:15", text: "Financial review started" },
  { time: "10:30", text: "Ready for bed allocation" }
];

function getDefaultTabForPatient(type: AdmissionRow["type"]) {
  return type === "Planned" ? plannedTabs[0] : emergencyTabs[0];
}

function AdmissionInformationForm() {
  const [admissionSource, setAdmissionSource] = useState("OPD");
  const [doctor, setDoctor] = useState("Dr Shah");
  const [admissionType, setAdmissionType] = useState("Planned");
  const [createdTime, setCreatedTime] = useState("10:15 AM");
  const [diagnosis, setDiagnosis] = useState("");
  const [expectedStay, setExpectedStay] = useState("");
  const todayIso = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Calcutta" }).format(new Date());

  return (
    <div className="ipd-form-grid">
      <label className="ipd-field">
        <span>Source</span>
        <select
          className="ipd-input"
          value={admissionSource}
          onChange={(event) => setAdmissionSource(event.target.value)}
        >
          <option value="OPD">OPD</option>
          <option value="Referral">Referral</option>
          <option value="Direct">Direct</option>
          <option value="ER">ER</option>
        </select>
      </label>
      <label className="ipd-field">
        <span>Doctor</span>
        <input
          className="ipd-input"
          type="text"
          value={doctor}
          onChange={(event) => setDoctor(event.target.value)}
          placeholder="Enter doctor name"
        />
      </label>
      <div className="ipd-field">
        <span>Admission Type</span>
        <div className="ipd-radio-row" role="radiogroup" aria-label="Admission Type">
          <label className="ipd-radio">
            <input
              type="radio"
              name="admissionType"
              value="Planned"
              checked={admissionType === "Planned"}
              onChange={(event) => setAdmissionType(event.target.value)}
            />
            <span>Planned</span>
          </label>
          <label className="ipd-radio">
            <input
              type="radio"
              name="admissionType"
              value="Emergency"
              checked={admissionType === "Emergency"}
              onChange={(event) => setAdmissionType(event.target.value)}
            />
            <span>Emergency</span>
          </label>
        </div>
      </div>
      <label className="ipd-field">
        <span>Created Time</span>
        <input
          className="ipd-input"
          type="text"
          value={createdTime}
          onChange={(event) => setCreatedTime(event.target.value)}
          placeholder="10:15 AM"
        />
      </label>
      <label className="ipd-field">
        <span>Diagnosis</span>
        <input
          className="ipd-input"
          type="text"
          value={diagnosis}
          onChange={(event) => setDiagnosis(event.target.value)}
          placeholder="Enter diagnosis"
        />
      </label>
      <label className="ipd-field">
        <span>Expected Stay</span>
        <input
          className="ipd-input"
          type="date"
          min={todayIso}
          value={expectedStay}
          onChange={(event) => setExpectedStay(event.target.value)}
        />
      </label>
    </div>
  );
}

function PatientSnapshotCard({ patient }: { patient: AdmissionRow }) {
  const [isEditing, setIsEditing] = useState(false);
  const [details, setDetails] = useState({
    name: patient.patient,
    age: patient.age,
    gender: patient.gender,
    mobile: patient.mobile,
    abha: patient.abha,
    previousAdmissions: patient.previousAdmissions,
    lastVisit: patient.lastVisit,
    allergy: patient.allergy,
    medicalCondition: patient.medicalCondition,
    emergencyName: patient.emergencyName,
    emergencyPhone: patient.emergencyPhone,
    emergencyRelationship: patient.emergencyRelationship
  });

  return (
    <div className="ipd-snapshot-sheet">
      <div className="ipd-snapshot-sheet__photo">
        <div className="ipd-patient-photo">{patient.photoInitials}</div>
        <p>{patient.patient}</p>
        <button
          type="button"
          className="ipd-doc-secondary-btn"
          onClick={() => setIsEditing((current) => !current)}
        >
          {isEditing ? "Close Edit" : "Edit Details"}
        </button>
      </div>

      <dl className="ipd-snapshot-list">
        <div className="ipd-snapshot-list__row">
          <dt>UHID</dt>
          <dd>{patient.uhid}</dd>
        </div>

        {isEditing ? (
          <>
            <div className="ipd-snapshot-list__row">
              <dt>Name</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.name}
                  onChange={(event) => setDetails((current) => ({ ...current, name: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Age</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.age}
                  onChange={(event) => setDetails((current) => ({ ...current, age: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Gender</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.gender}
                  onChange={(event) => setDetails((current) => ({ ...current, gender: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Mobile</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.mobile}
                  onChange={(event) => setDetails((current) => ({ ...current, mobile: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>ABHA</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.abha}
                  onChange={(event) => setDetails((current) => ({ ...current, abha: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Previous Admissions</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.previousAdmissions}
                  onChange={(event) => setDetails((current) => ({ ...current, previousAdmissions: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Last Visit</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.lastVisit}
                  onChange={(event) => setDetails((current) => ({ ...current, lastVisit: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Allergy</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.allergy}
                  onChange={(event) => setDetails((current) => ({ ...current, allergy: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Existing Medical Condition</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.medicalCondition}
                  onChange={(event) =>
                    setDetails((current) => ({ ...current, medicalCondition: event.target.value }))
                  }
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Emergency Contact Name</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.emergencyName}
                  onChange={(event) => setDetails((current) => ({ ...current, emergencyName: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Emergency Contact Phone</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.emergencyPhone}
                  onChange={(event) => setDetails((current) => ({ ...current, emergencyPhone: event.target.value }))}
                />
              </dd>
            </div>
            <div className="ipd-snapshot-list__row ipd-snapshot-list__row--full">
              <dt>Emergency Contact Relationship</dt>
              <dd>
                <input
                  className="ipd-input ipd-snapshot-input"
                  type="text"
                  value={details.emergencyRelationship}
                  onChange={(event) =>
                    setDetails((current) => ({ ...current, emergencyRelationship: event.target.value }))
                  }
                />
              </dd>
            </div>
          </>
        ) : (
          <>
            <div className="ipd-snapshot-list__row">
              <dt>Name</dt>
              <dd>{details.name}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Age</dt>
              <dd>{details.age}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Gender</dt>
              <dd>{details.gender}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Mobile</dt>
              <dd>{details.mobile}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>ABHA</dt>
              <dd>{details.abha}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Previous Admissions</dt>
              <dd>{details.previousAdmissions}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Last Visit</dt>
              <dd>{details.lastVisit}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Allergy</dt>
              <dd>{details.allergy}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Existing Medical Condition</dt>
              <dd>{details.medicalCondition}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Emergency Contact Name</dt>
              <dd>{details.emergencyName}</dd>
            </div>
            <div className="ipd-snapshot-list__row">
              <dt>Emergency Contact Phone</dt>
              <dd>{details.emergencyPhone}</dd>
            </div>
            <div className="ipd-snapshot-list__row ipd-snapshot-list__row--full">
              <dt>Emergency Contact Relationship</dt>
              <dd>{details.emergencyRelationship}</dd>
            </div>
          </>
        )}
      </dl>

      {isEditing ? (
        <div className="ipd-snapshot-actions">
          <button type="button" className="ipd-doc-secondary-btn" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
          <button type="button" className="ipd-cta" onClick={() => setIsEditing(false)}>
            Save Changes
          </button>
        </div>
      ) : null}
    </div>
  );
}

function DocumentsPanel() {
  return (
    <div className="ipd-doc-grid">
      <section className="ipd-doc-section">
        <div className="ipd-doc-section__header">
          <div>
            <h4>Identity Proof</h4>
            <p>Upload government-issued identity proof for admission verification.</p>
          </div>
        </div>
        <div className="ipd-doc-section__body">
          <label className="ipd-field">
            <span>Document type</span>
            <select className="ipd-input" defaultValue="Aadhaar">
              <option value="Aadhaar">Aadhaar</option>
              <option value="Driving License">Driving License</option>
              <option value="Passport">Passport</option>
              <option value="PAN Card">PAN Card</option>
              <option value="Voter ID">Voter ID</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label className="ipd-field">
            <span>Upload proof</span>
            <input className="ipd-input ipd-file-input" type="file" />
          </label>
        </div>
      </section>

      <section className="ipd-doc-section">
        <div className="ipd-doc-section__header">
          <div>
            <h4>Attendant Details</h4>
            <p>Capture the relative details and generate an attendant card.</p>
          </div>
          <button type="button" className="ipd-doc-secondary-btn">
            Print Attendant Card
          </button>
        </div>
        <div className="ipd-doc-section__body ipd-doc-section__body--three">
          <label className="ipd-field">
            <span>Relative name</span>
            <input className="ipd-input" type="text" placeholder="Enter relative name" />
          </label>
          <label className="ipd-field">
            <span>Relationship</span>
            <input className="ipd-input" type="text" placeholder="Enter relationship" />
          </label>
          <label className="ipd-field">
            <span>Mobile number</span>
            <input className="ipd-input" type="tel" placeholder="Enter mobile number" />
          </label>
          <label className="ipd-field ipd-doc-section__wide">
            <span>Address</span>
            <textarea className="ipd-input ipd-textarea" placeholder="Enter address" rows={3} />
          </label>
        </div>
      </section>

      <section className="ipd-doc-section">
        <div className="ipd-doc-section__header">
          <div>
            <h4>Admission Advice</h4>
            <p>Upload doctor referrals and related clinical documents.</p>
          </div>
        </div>
        <div className="ipd-doc-section__body">
          <label className="ipd-field">
            <span>Referral / clinical document</span>
            <input className="ipd-input ipd-file-input" type="file" multiple />
          </label>
        </div>
      </section>

      <section className="ipd-doc-section">
        <div className="ipd-doc-section__header">
          <div>
            <h4>Insurance Documents</h4>
            <p>Store insurance-related proof and pre-authorization records.</p>
          </div>
        </div>
        <div className="ipd-doc-section__body">
          <label className="ipd-field">
            <span>Insurance document type</span>
            <select className="ipd-input" defaultValue="Insurance Card">
              <option value="Insurance Card">Insurance card</option>
              <option value="Policy Number">Policy number</option>
              <option value="Pre Authorization Card">Pre authorization card</option>
            </select>
          </label>
          <label className="ipd-field">
            <span>Upload insurance file</span>
            <input className="ipd-input ipd-file-input" type="file" />
          </label>
        </div>
      </section>

      <section className="ipd-doc-section">
        <div className="ipd-doc-section__header">
          <div>
            <h4>Consent Forms</h4>
            <p>Attach signed consent forms for admission and procedures.</p>
          </div>
        </div>
        <div className="ipd-doc-section__body">
          <label className="ipd-field">
            <span>Upload consent form</span>
            <input className="ipd-input ipd-file-input" type="file" />
          </label>
        </div>
      </section>

      <section className="ipd-doc-section">
        <div className="ipd-doc-section__header">
          <div>
            <h4>Additional Documents</h4>
            <p>Keep any extra supporting file attached to the admission record.</p>
          </div>
        </div>
        <div className="ipd-doc-section__body">
          <label className="ipd-field">
            <span>Upload additional file</span>
            <input className="ipd-input ipd-file-input" type="file" />
          </label>
        </div>
      </section>
    </div>
  );
}

function TriagePanel() {
  const [triageStatus, setTriageStatus] = useState("Ongoing");

  return (
    <div className="ipd-form-grid">
      <label className="ipd-field ipd-form-span-2">
        <span>Triage status</span>
        <div className="ipd-radio-row" role="radiogroup" aria-label="Triage status">
          {["Triage done", "Ongoing", "Completed"].map((status) => (
            <label key={status} className="ipd-radio">
              <input
                type="radio"
                name="triageStatus"
                value={status}
                checked={triageStatus === status}
                onChange={(event) => setTriageStatus(event.target.value)}
              />
              <span>{status}</span>
            </label>
          ))}
        </div>
      </label>
      <label className="ipd-field">
        <span>Notes</span>
        <textarea className="ipd-input ipd-textarea" rows={4} placeholder="Add triage notes" />
      </label>
    </div>
  );
}

function ErBedAllocationPanel() {
  return (
    <div className="ipd-bed-ward-list">
      <section className="ipd-bed-ward">
        <h4>ER Room Beds</h4>
        <div className="ipd-bed-chip-row">
          <button type="button" className="ipd-bed-chip ipd-bed-chip--occupied">
            ER001
          </button>
          <button type="button" className="ipd-bed-chip">
            ER002
          </button>
        </div>
      </section>
    </div>
  );
}

function ErStatusPanel() {
  const [condition, setCondition] = useState("Critical");
  const [disposition, setDisposition] = useState("Observation");
  const [clearance, setClearance] = useState({
    triageCompleted: false,
    doctorAssessmentCompleted: false,
    stabilizationCompleted: false,
    admissionRecommended: false
  });
  const [recommendation, setRecommendation] = useState("");

  return (
    <div className="ipd-form-grid">
      <label className="ipd-field">
        <span>ER Doctor</span>
        <input className="ipd-input" type="text" value="Dr. Sharma" readOnly />
      </label>
      <label className="ipd-field">
        <span>Assigned At</span>
        <input className="ipd-input" type="text" value="10:45 AM" readOnly />
      </label>
      <div className="ipd-field ipd-form-span-2">
        <span>Condition</span>
        <div className="ipd-radio-row" role="radiogroup" aria-label="Condition">
          {["Critical", "Unstable", "Stable"].map((item) => (
            <label key={item} className="ipd-radio">
              <input
                type="radio"
                name="condition"
                value={item}
                checked={condition === item}
                onChange={(event) => setCondition(event.target.value)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="ipd-field ipd-form-span-2">
        <span>Disposition</span>
        <div className="ipd-radio-row" role="radiogroup" aria-label="Disposition">
          {["Discharge", "Observation", "IPD Admission", "ICU Admission", "OT Transfer"].map((item) => (
            <label key={item} className="ipd-radio">
              <input
                type="radio"
                name="disposition"
                value={item}
                checked={disposition === item}
                onChange={(event) => setDisposition(event.target.value)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="ipd-field ipd-form-span-2">
        <span>Clearance Status</span>
        <div className="ipd-checklist ipd-checklist--compact">
          {[
            ["triageCompleted", "Triage Completed"],
            ["doctorAssessmentCompleted", "Doctor Assessment Completed"],
            ["stabilizationCompleted", "Stabilization Completed"],
            ["admissionRecommended", "Admission Recommended"]
          ].map(([key, label]) => (
            <label key={key} className="ipd-check-item">
              <input
                type="checkbox"
                checked={clearance[key as keyof typeof clearance]}
                onChange={(event) =>
                  setClearance((current) => ({
                    ...current,
                    [key]: event.target.checked
                  }))
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>
      <label className="ipd-field ipd-form-span-2">
        <span>Recommendation</span>
        <textarea
          className="ipd-input ipd-textarea"
          rows={4}
          value={recommendation}
          onChange={(event) => setRecommendation(event.target.value)}
          placeholder="Add recommendation"
        />
      </label>
    </div>
  );
}

function EmergencyConvertPanel() {
  return (
    <div className="ipd-card ipd-card--wide">
      <span>Convert to IPD</span>
      <strong>Decide later</strong>
      <p>This tab will hold the final conversion workflow after the emergency flow is finalized.</p>
    </div>
  );
}

export default function AdmissionsPage() {
  const [selectedPatient, setSelectedPatient] = useState<AdmissionRow>(rows[0]);
  const [activeTab, setActiveTab] = useState(plannedTabs[0]);
  const [bedDrawerOpen, setBedDrawerOpen] = useState(false);

  const isPlanned = selectedPatient.type === "Planned";
  const currentTabs = isPlanned ? plannedTabs : emergencyTabs;

  const workspaceTitle = useMemo(() => {
    if (isPlanned) return "Planned admission workspace";
    return "Emergency admission workspace";
  }, [isPlanned]);

  return (
    <div className="ipd-admission-shell ml-[5px]">
      <section className="ipd-page-header">
        <div>
          <p className="ipd-kicker">Admissions desk</p>
          <h2>Admission workspace</h2>
          
        </div>

        <div className="ipd-page-header__actions">
          <button type="button" className="ipd-cta">
            <Plus className="h-4 w-4" />
            New Admission
          </button>
          <label className="ipd-search">
            <Search className="h-4 w-4" />
            <input type="text" placeholder="Search Patient / UHID / Mobile" />
          </label>
          <span className="ipd-summary-chip">
            <strong>Beds available</strong>
            <b>26</b>
          </span>
          <span className="ipd-summary-chip">
            <strong>Admitted today</strong>
            <b>15</b>
          </span>
        </div>
      </section>

      <div className="ipd-admission-layout ">
        <section className="ipd-panel ipd-queue-panel">
          <div className="ipd-panel__header">
            <h3>Admission queue</h3>
            <span>Click a patient to open workspace</span>
          </div>

          <div className="ipd-queue">
            <div className="ipd-queue__head">
              <span>Patient</span>
              <span>Type</span>
              <span>Doctor</span>
              <span>Status</span>
              <span>Bed</span>
              <span>Created</span>
              <span>Action</span>
            </div>

            <div className="ipd-queue__divider" />

            <div className="ipd-queue__body">
              {rows.map((row) => {
                const active = selectedPatient.patient === row.patient;
                return (
                  <article
                    key={`${row.patient}-${row.created}`}
                    className={[
                      "ipd-queue__row",
                      active ? "ipd-queue__row--active" : ""
                    ].join(" ")}
                    onClick={() => {
                      setSelectedPatient(row);
                      setActiveTab(getDefaultTabForPatient(row.type));
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        setSelectedPatient(row);
                        setActiveTab(getDefaultTabForPatient(row.type));
                      }
                    }}
                  >
                    <strong>{row.patient}</strong>
                    <span>{row.type}</span>
                    <span>{row.doctor}</span>
                    <span>{row.status}</span>
                    <span>{row.bed}</span>
                    <span>{row.created}</span>
                    {row.type === "Emergency" ? <span className="ipd-row-badge">ER</span> : null}
                    <button type="button" aria-label={`Open ${row.patient}`}>
                      &gt;
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="ipd-panel ipd-workspace-panel">
          <div className="ipd-workspace-shell">
            <div className="ipd-panel__header">
              <div>
                <h3>{workspaceTitle}</h3>
                <span>
                  {selectedPatient.patient} · {selectedPatient.doctor} · {selectedPatient.created}
                </span>
              </div>
              {isPlanned ? (
                <button
                  type="button"
                  className="ipd-bed-launcher"
                  onClick={() => setBedDrawerOpen(true)}
                >
                  <BedDouble className="h-4 w-4" />
                  Bed Allocation
                </button>
              ) : null}
            </div>

            {isPlanned ? (
              <>
                <div className="ipd-tabs" role="tablist" aria-label="Admission workspace sections">
                  {currentTabs.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      className={activeTab === tab ? "ipd-tab ipd-tab--active" : "ipd-tab"}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="ipd-tab-panel">
                  {activeTab === "Patient Snapshot" ? (
                    <PatientSnapshotCard key={selectedPatient.uhid} patient={selectedPatient} />
                  ) : null}
                  {activeTab === "Admission Information" ? (
                    <AdmissionInformationForm key={selectedPatient.uhid} />
                  ) : null}

                  {activeTab === "Workflow Checklist" ? (
                    <div className="ipd-checklist">
                      {checklist.map((entry, index) => (
                        <div
                          key={entry.item}
                          className={entry.status === "Pending" ? "ipd-checklist__row ipd-checklist__row--pending" : "ipd-checklist__row"}
                        >
                          <span>{index + 1}</span>
                          <p>{entry.item}</p>
                          <strong className={entry.status === "Pending" ? "ipd-checklist__status ipd-checklist__status--pending" : "ipd-checklist__status"}>
                            {entry.status}
                          </strong>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeTab === "Financial Panel" ? (
                    <article className="ipd-card ipd-card--wide">
                      <span>Financial status</span>
                      <strong>{selectedPatient.status}</strong>
                      <p>{selectedPatient.financial}</p>
                    </article>
                  ) : null}

                  {activeTab === "Documents Panel" ? (
                    <DocumentsPanel />
                  ) : null}

                  {activeTab === "Activity Timeline" ? (
                    <div className="ipd-timeline">
                      {timeline.map((item) => (
                        <article key={item.time} className="ipd-timeline__row">
                          <strong>{item.time}</strong>
                          <p>{item.text}</p>
                        </article>
                      ))}
                    </div>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <div className="ipd-tabs" role="tablist" aria-label="Emergency workspace sections">
                  {currentTabs.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      className={activeTab === tab ? "ipd-tab ipd-tab--active" : "ipd-tab"}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="ipd-tab-panel">
                  {activeTab === "Patient Snapshot" ? (
                    <PatientSnapshotCard key={selectedPatient.uhid} patient={selectedPatient} />
                  ) : null}

                  {activeTab === "Triage" ? <TriagePanel /> : null}

                  {activeTab === "ER Bed Allocation" ? <ErBedAllocationPanel /> : null}

                  {activeTab === "ER Status" ? <ErStatusPanel /> : null}

                  {activeTab === "Financial" ? (
                    <article className="ipd-card ipd-card--wide">
                      <span>Financial status</span>
                      <strong>{selectedPatient.status}</strong>
                      <p>{selectedPatient.financial}</p>
                    </article>
                  ) : null}

                  {activeTab === "Convert to IPD" ? <EmergencyConvertPanel /> : null}
                </div>
              </>
            )}

            <div className="ipd-footer-bar">
              <button type="button" className="ipd-footer-bar__ghost">
                Save Draft
              </button>
              <button type="button" className="ipd-footer-bar__ghost">
                Print
              </button>
              <button type="button" className="ipd-footer-bar__primary">
                {isPlanned ? "Proceed to Admit" : "Stabilize & Admit"}
              </button>
            </div>
          </div>
        </section>
      </div>

      {bedDrawerOpen ? (
        <button
          type="button"
          className="ipd-drawer-backdrop"
          aria-label="Close bed allocation drawer"
          onClick={() => setBedDrawerOpen(false)}
        />
      ) : null}

      <aside className={bedDrawerOpen ? "ipd-bed-drawer ipd-bed-drawer--open" : "ipd-bed-drawer"}>
        <div className="ipd-bed-drawer__header">
          <div>
            <h3>Bed Allocation</h3>
          </div>
          <button type="button" onClick={() => setBedDrawerOpen(false)}>
            Close
          </button>
        </div>

        <div className="ipd-bed-ward-list">
          {[
            { ward: "Ward 1", beds: ["P001", "P002"] },
            { ward: "Ward 2", beds: ["P001", "P002"] },
            { ward: "ICU", beds: ["I001", "I002"] }
          ].map((ward) => (
            <section key={ward.ward} className="ipd-bed-ward">
              <h4>{ward.ward}</h4>
              <div className="ipd-bed-chip-row">
                {ward.beds.map((bed, index) => (
                  <button
                    key={`${ward.ward}-${bed}`}
                    type="button"
                    className={index % 2 === 0 ? "ipd-bed-chip ipd-bed-chip--occupied" : "ipd-bed-chip"}
                  >
                    {bed}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </aside>
    </div>
  );
}

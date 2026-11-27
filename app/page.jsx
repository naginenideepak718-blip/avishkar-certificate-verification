
import { certificates } from "../data/certificates";
import { Award, CircleCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const certificate =
    certificates["AVSH-2026-DJDY0MZF"];

  if (!certificate) {
    return <main className="page-shell">
      <h1>Certificate not found</h1>
    </main>;
  }

  return (
    <main className="page-shell">

      {/* NAVBAR WITH AVISHKAR LOGO */}
      <header className="navbar">
        <Link href="/" className="brand">
          <div className="brand-icon">
            <Award size={35} />
          </div>
          <span>Avishkar</span>
        </Link>
      </header>

      {/* CERTIFICATE DETAILS */}
      <section className="verification-wrapper">

        <div className="verification-card">

          {/* VERIFIED ICON */}
          <div className="status-icon success">
            <CircleCheck size={55} />
          </div>

          <h1>Certificate Verified</h1>

          <p className="status-description">
            Certificate is valid
          </p>

          {/* STUDENT DETAILS */}
          <div className="details-grid">

            <div className="detail-box full-width">
              <span>Student Name</span>
              <strong>{certificate.studentName}</strong>
            </div>

            <div className="detail-box full-width">
              <span>Internship Domain</span>
              <strong>{certificate.domain}</strong>
            </div>

            {/* DATES */}
            <div className="date-grid">

              <div className="detail-box">
                <span>Start Date</span>
                <strong>{certificate.startDate}</strong>
              </div>

              <div className="detail-box">
                <span>End Date</span>
                <strong>{certificate.endDate}</strong>
              </div>

              <div className="detail-box">
                <span>Issue Date</span>
                <strong>{certificate.issueDate}</strong>
              </div>

            </div>

            {/* CERTIFICATE ID */}
            <div className="detail-box full-width">
              <span>Certificate ID</span>
              <strong className="certificate-id">
                {certificate.certificateId}
              </strong>
            </div>

          </div>
        </div>
      </section>

      {/* ORIGINAL FOOTER */}
      <footer className="footer">
        <h3>Avishkar Certificate Generator</h3>
        <p>
          Powered by Firebase • Built with Next.js
        </p>
      </footer>

    </main>
  );
}

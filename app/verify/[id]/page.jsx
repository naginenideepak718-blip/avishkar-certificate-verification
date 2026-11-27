
import { certificates } from "../../../data/certificates";
import { Award, CircleCheck, CircleX } from "lucide-react";
import Link from "next/link";

export default async function VerifyPage({ params }) {
  const { id } = await params;
  const certificate = certificates[decodeURIComponent(id)];

  const isValid = Boolean(
    certificate && certificate.status === "valid"
  );

  return (
    <main className="page-shell">
      <header className="navbar">
        <Link href="/" className="brand">
          <div className="brand-icon">
            <Award size={35} />
          </div>
          <span>Avishkar</span>
        </Link>
      </header>

      <section className="verification-wrapper">
        <div className="verification-card">

          <div className={`status-icon ${isValid ? "success" : "error"}`}>
            {isValid ? (
              <CircleCheck size={55} />
            ) : (
              <CircleX size={55} />
            )}
          </div>

          <h1>
            {isValid
              ? "Certificate Verified"
              : "Certificate Not Found"}
          </h1>

          <p className="status-description">
            {isValid
              ? "Certificate is valid"
              : "This certificate ID could not be verified"}
          </p>

          {isValid && (
            <div className="details-grid">

              <div className="detail-box full-width">
                <span>Student Name</span>
                <strong>{certificate.studentName}</strong>
              </div>

              <div className="detail-box full-width">
                <span>Internship Domain</span>
                <strong>{certificate.domain}</strong>
              </div>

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

              <div className="detail-box full-width">
                <span>Certificate ID</span>
                <strong className="certificate-id">
                  {certificate.certificateId}
                </strong>
              </div>

            </div>
          )}

          <Link href="/" className="back-link">
            Verify Another Certificate
          </Link>
        </div>
      </section>

      <footer className="footer">
        <h3>Avishkar Certificate Generator</h3>
        <p>Powered by Firebase • Built with Next.js</p>
      </footer>
    </main>
  );
}

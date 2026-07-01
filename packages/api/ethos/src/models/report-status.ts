/** The status of a report in the workflow. */
export enum ReportStatus {
    /** The report is in draft status and has not been submitted for review. */
    draft = 0,
    /** The report has been submitted for review and is awaiting a decision. */
    inProgress = 1,
    /** The report has been approved. */
    approved = 2,
    /** The report has been rejected. */
    rejected = 3,
    /** The report has been accepted. */
    accepted = 4,
    /** The report is currently under review. */
    inReview = 7,
    /** The report has been archived. */
    archived = 9,
    /** The report has been voided. */
    voided = 11,
    /** The report has been issued. */
    issued = 12
}
export enum LogoutType {
    normal = "normal",
    sessionTimeout = "session_timeout",
    forced = "forced",
    systemMaintenance = "system_maintenance",
    securityViolation = "security_violation"
}

/** Defines the logout request model. */
export interface ILogoutRequest {
    readonly deviceId: string;
    readonly logoutType: LogoutType;
}
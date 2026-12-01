/**
 * Role contract for future shared backend API.
 * Frontend role is informational only — backend must enforce own-record access.
 */
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  STUDENT: 'student',
}

export const APP_ROLE = ROLES.STUDENT

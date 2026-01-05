export type UserRole = "admin" | "instructor" | "student"

export interface User {
  id: string
  email: string
  role: UserRole
  full_name: string
  created_at: string
}

export interface Course {
  id: string
  name: string
  description: string
  instructor_id: string
  start_date: string
  end_date: string
}

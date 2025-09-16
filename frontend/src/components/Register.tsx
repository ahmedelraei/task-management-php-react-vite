import React from "react";

interface RegisterProps {
  onRegister: (
    email: string,
    password: string,
    confirmPassword: string,
    role: "user" | "manager"
  ) => Promise<void>;
  onSwitchToLogin: () => void;
  loading: boolean;
  error: string;
}

export const Register: React.FC<RegisterProps> = ({
  onRegister,
  onSwitchToLogin,
  loading,
  error,
}) => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;
    const role = formData.get("role") as "user" | "manager";

    await onRegister(email, password, confirmPassword, role);
  };

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5 col-xl-4">
            <div className="text-center mb-4">
              <div
                className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: "64px", height: "64px" }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="h3 mb-1">Create account</h2>
              <p className="text-muted">
                Join Task Manager to organize your work
              </p>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger border-0" role="alert">
                    <div className="d-flex align-items-center">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="me-2"
                      >
                        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      {error}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-medium">
                      Email address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="form-control form-control-lg"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-medium">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      className="form-control form-control-lg"
                      placeholder="Create a password"
                      required
                      minLength={6}
                    />
                    <div className="form-text">
                      Must be at least 6 characters long
                    </div>
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="confirmPassword"
                      className="form-label fw-medium"
                    >
                      Confirm password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      id="confirmPassword"
                      className="form-control form-control-lg"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="role" className="form-label fw-medium">
                      Account Type
                    </label>
                    <select
                      name="role"
                      id="role"
                      className="form-select form-select-lg"
                      required
                      defaultValue="user"
                    >
                      <option value="user">Team Member</option>
                      <option value="manager">Manager</option>
                    </select>
                    <div className="form-text">
                      Managers can create and assign tasks to team members
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 mb-3"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Creating account...
                      </>
                    ) : (
                      "Create account"
                    )}
                  </button>
                </form>

                <div className="text-center">
                  <span className="text-muted">Already have an account? </span>
                  <button
                    className="btn btn-link p-0 text-decoration-none"
                    onClick={onSwitchToLogin}
                  >
                    Sign in
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F172A",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        color: "#FFFFFF",
      }}
    >
      {/* Top Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          background: "rgba(30, 41, 59, 0.8)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              background: "#3B82F6",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </div>
          <span
            style={{
              fontSize: "20px",
              fontWeight: "700",
              color: "#FFFFFF",
              letterSpacing: "-0.5px",
            }}
          >
            Dashboard
          </span>
        </div>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Profile Button */}
          <button
            onClick={() => navigate("/profile")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "10px",
              background: "#334155",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#475569";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.15)";
              e.target.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#334155";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.08)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Profile
          </button>

          {/* Logout Button */}
          <button
            onClick={logoutHandler}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "10px",
              background: "#EF4444",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "inherit",
              boxShadow: "0 4px 14px rgba(239, 68, 68, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#DC2626";
              e.target.style.boxShadow = "0 6px 20px rgba(239, 68, 68, 0.4)";
              e.target.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#EF4444";
              e.target.style.boxShadow = "0 4px 14px rgba(239, 68, 68, 0.3)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main
        style={{
          padding: "40px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* Welcome Section */}
        <div
          style={{
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#FFFFFF",
              marginBottom: "8px",
              letterSpacing: "-0.5px",
            }}
          >
            Welcome Back 👋
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "#94A3B8",
              margin: 0,
            }}
          >
            Here's what's happening with your account today.
          </p>
        </div>

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          {[
            {
              title: "Total Users",
              value: "2,543",
              change: "+12.5%",
              positive: true,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
              color: "#3B82F6",
            },
            {
              title: "Revenue",
              value: "$45,231",
              change: "+8.2%",
              positive: true,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              ),
              color: "#10B981",
            },
            {
              title: "Active Sessions",
              value: "1,205",
              change: "-2.1%",
              positive: false,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
                </svg>
              ),
              color: "#F59E0B",
            },
            {
              title: "Bounce Rate",
              value: "42.3%",
              change: "-5.4%",
              positive: true,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 20V10" />
                  <path d="M12 20V4" />
                  <path d="M6 20v-6" />
                </svg>
              ),
              color: "#8B5CF6",
            },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                background: "#1E293B",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: "16px",
                padding: "24px",
                transition: "all 0.2s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 10px 40px -10px rgba(0, 0, 0, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.06)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: `${stat.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    background: stat.positive ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)",
                    color: stat.positive ? "#10B981" : "#EF4444",
                  }}
                >
                  {stat.change}
                </span>
              </div>
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#94A3B8",
                  marginBottom: "8px",
                  marginTop: 0,
                }}
              >
                {stat.title}
              </h3>
              <p
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#FFFFFF",
                  margin: 0,
                  letterSpacing: "-0.5px",
                }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "24px",
          }}
        >
          {/* Main Chart Area */}
          <div
            style={{
              background: "#1E293B",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "16px",
              padding: "28px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#FFFFFF",
                    marginBottom: "4px",
                    marginTop: 0,
                  }}
                >
                  Activity Overview
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748B",
                    margin: 0,
                  }}
                >
                  Your weekly performance metrics
                </p>
              </div>
              <button
                style={{
                  padding: "8px 16px",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "8px",
                  background: "#334155",
                  color: "#CBD5E1",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "inherit",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#475569";
                  e.target.style.color = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#334155";
                  e.target.style.color = "#CBD5E1";
                }}
              >
                View Report
              </button>
            </div>

            {/* Chart Placeholder */}
            <div
              style={{
                height: "280px",
                background: "linear-gradient(180deg, rgba(59, 130, 246, 0.1) 0%, transparent 100%)",
                borderRadius: "12px",
                border: "1px dashed rgba(59, 130, 246, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.5"
              >
                <path d="M3 3v18h18" />
                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
              </svg>
              <span
                style={{
                  color: "#64748B",
                  fontSize: "14px",
                }}
              >
                Chart component goes here
              </span>
            </div>
          </div>

          {/* Side Panel */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Quick Actions */}
            <div
              style={{
                background: "#1E293B",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#FFFFFF",
                  marginBottom: "16px",
                  marginTop: 0,
                }}
              >
                Quick Actions
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { label: "View Profile", icon: "👤", path: "/profile" },
                  { label: "Settings", icon: "⚙️", path: "#" },
                  { label: "Help Center", icon: "❓", path: "#" },
                ].map((action, i) => (
                  <button
                    key={i}
                    onClick={() => action.path !== "#" && navigate(action.path)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 16px",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      borderRadius: "10px",
                      background: "#334155",
                      color: "#CBD5E1",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      textAlign: "left",
                      fontFamily: "inherit",
                      width: "100%",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#475569";
                      e.target.style.borderColor = "rgba(255, 255, 255, 0.12)";
                      e.target.style.color = "#FFFFFF";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "#334155";
                      e.target.style.borderColor = "rgba(255, 255, 255, 0.06)";
                      e.target.style.color = "#CBD5E1";
                    }}
                  >
                    <span style={{ fontSize: "18px" }}>{action.icon}</span>
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div
              style={{
                background: "#1E293B",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: "16px",
                padding: "24px",
                flex: 1,
              }}
            >
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#FFFFFF",
                  marginBottom: "16px",
                  marginTop: 0,
                }}
              >
                Recent Activity
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  {
                    text: "Logged in successfully",
                    time: "2 min ago",
                    color: "#10B981",
                  },
                  {
                    text: "Profile updated",
                    time: "1 hour ago",
                    color: "#3B82F6",
                  },
                  {
                    text: "New device detected",
                    time: "3 hours ago",
                    color: "#F59E0B",
                  },
                  {
                    text: "Password changed",
                    time: "1 day ago",
                    color: "#8B5CF6",
                  },
                ].map((activity, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: activity.color,
                        marginTop: "6px",
                        flexShrink: 0,
                        boxShadow: `0 0 8px ${activity.color}40`,
                      }}
                    />
                    <div>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "#CBD5E1",
                          margin: "0 0 4px 0",
                          fontWeight: "500",
                        }}
                      >
                        {activity.text}
                      </p>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#64748B",
                          margin: 0,
                        }}
                      >
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Keyframes */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
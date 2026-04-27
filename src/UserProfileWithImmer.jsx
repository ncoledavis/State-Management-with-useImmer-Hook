import { useImmer } from "use-immer";

export default function UserProfileWithImmer() {
  const [state, updateState] = useImmer({
    selectedUserIndex: 0,
    users: [
      {
        name: "John Doe",
        email: "",
        contactDetails: { phone: "", address: "" },
        preferences: { newsletter: false, notifications: false },
      },
      {
        name: "Jane Smith",
        email: "",
        contactDetails: { phone: "", address: "" },
        preferences: { newsletter: true, notifications: false },
      },
    ],
  });

  const userProfile = state.users[state.selectedUserIndex];

  const handleNameChange = (e) => {
    updateState((draft) => {
      draft.users[draft.selectedUserIndex].name = e.target.value;
    });
  };

  const handlePhoneChange = (e) => {
    updateState((draft) => {
      draft.users[draft.selectedUserIndex].contactDetails.phone = e.target.value;
    });
  };

  const handleAddressChange = (e) => {
    updateState((draft) => {
      draft.users[draft.selectedUserIndex].contactDetails.address = e.target.value;
    });
  };

  const toggleNewsletter = () => {
    updateState((draft) => {
      const user = draft.users[draft.selectedUserIndex];
      user.preferences.newsletter = !user.preferences.newsletter;
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>User Profile</h2>

        <select
          style={styles.select}
          value={state.selectedUserIndex}
          onChange={(e) => {
            const value = e.target.value;

            updateState((draft) => {
              if (value === "new") {
                draft.users.push({
                  name: "",
                  email: "",
                  contactDetails: { phone: "", address: "" },
                  preferences: { newsletter: false, notifications: false },
                });
                draft.selectedUserIndex = draft.users.length - 1;
              } else {
                draft.selectedUserIndex = Number(value);
              }
            });
          }}
        >
          <option value="new">+ New User</option>
          {state.users.map((user, index) => (
            <option key={index} value={index}>
              {user.name || `User ${index + 1}`}
            </option>
          ))}
        </select>

        <input
          style={{ ...styles.input }}
          type="text"
          placeholder="Name"
          value={userProfile.name}
          maxLength={30}
          onChange={(e) => {
            const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
            handleNameChange({ target: { value } });
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px #60a5fa")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />
        {userProfile.name.length === 0 && (
          <span style={styles.error}>Name is required</span>
        )}
        {userProfile.name.length > 0 && (
          <span style={styles.valid}>✔ Name looks good</span>
        )}

        <input
          style={{ ...styles.input }}
          type="text"
          placeholder="Phone"
          value={userProfile.contactDetails.phone}
          maxLength={10}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "").slice(0, 10);
            handlePhoneChange({ target: { value } });
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px #60a5fa")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />
        {userProfile.contactDetails.phone.length > 0 &&
          userProfile.contactDetails.phone.length < 10 && (
            <span style={styles.error}>Phone must be 10 digits</span>
          )}
        {userProfile.contactDetails.phone.length === 10 && (
          <span style={styles.valid}>✔ Valid phone number</span>
        )}

        <input
          style={{ ...styles.input }}
          type="text"
          placeholder="Address"
          value={userProfile.contactDetails.address}
          onChange={handleAddressChange}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px #60a5fa")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />

        <label style={styles.switch}>
          <input
            type="checkbox"
            checked={userProfile.preferences.newsletter}
            onChange={toggleNewsletter}
            style={styles.hiddenCheckbox}
          />
          <span
            style={{
              ...styles.slider,
              ...(userProfile.preferences.newsletter ? styles.sliderActive : {}),
            }}
          >
            <span
              style={{
                ...styles.knob,
                transform: userProfile.preferences.newsletter
                  ? "translateX(20px)"
                  : "translateX(0px)",
              }}
            />
          </span>
          <span style={styles.switchLabel}>Newsletter</span>
        </label>

        <button
          style={styles.deleteButton}
          onClick={() => {
            updateState((draft) => {
              if (draft.users.length > 1) {
                draft.users.splice(draft.selectedUserIndex, 1);
                draft.selectedUserIndex = Math.max(
                  0,
                  draft.selectedUserIndex - 1
                );
              }
            });
          }}
        >
          Delete User
        </button>

        <div style={styles.output}>
          <pre>{JSON.stringify(userProfile, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
    width: "360px",
    transition: "transform 0.2s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#1d4ed8",
    fontSize: "22px",
  },
  input: {
    width: "90%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "14px",
    transition: "0.2s",
    textAlign: "left",
    background: "#f3f4f6",
    color: "#000000",
    boxShadow: "none",
  },
  select: {
    width: "90%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #60a5fa",
    fontSize: "14px",
    background: "#dbeafe",
    color: "#1e3a8a",
    fontWeight: "500",
  },
  switch: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px",
    cursor: "pointer",
  },
  hiddenCheckbox: {
    display: "none",
  },
  slider: {
    width: "42px",
    height: "22px",
    background: "#cbd5f5",
    borderRadius: "999px",
    position: "relative",
    display: "flex",
    alignItems: "center",
    transition: "background 0.25s ease",
    padding: "0",
  },
  sliderActive: {
    background: "#3b82f6",
  },
  knob: {
    width: "18px",
    height: "18px",
    background: "#ffffff",
    borderRadius: "50%",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    transition: "transform 0.25s ease",
  },
  switchLabel: {
    color: "#1e3a8a",
    fontWeight: "500",
    fontSize: "14px",
  },
  output: {
    background: "#eff6ff",
    padding: "12px",
    borderRadius: "10px",
    fontSize: "12px",
    maxHeight: "200px",
    overflow: "auto",
    border: "1px solid #bfdbfe",
  },
  deleteButton: {
    width: "90%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none",
    background: "#ef4444",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s",
  },
  valid: {
    width: "90%",
    color: "#16a34a",
    fontSize: "12px",
    marginTop: "-10px",
    marginBottom: "10px",
    textAlign: "left",
  },
  error: {
    width: "90%",
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "-10px",
    marginBottom: "10px",
    textAlign: "left",
  },
};
// src/ui/DockItem.jsx
export default function DockItem({ icon, label, onClick }) {
    return (
        <button
            onClick={onClick}
            style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.25s ease",
                color: "white"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px) scale(1.05)"
                e.currentTarget.style.background = "rgba(255,255,255,0.16)"
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)"
                e.currentTarget.style.background = "rgba(255,255,255,0.08)"
            }}
            title={label}
        >
            <img
                src={icon}
                alt={label}
                style={{
                width: 24,
                height: 24,
                opacity: 0.9
                }}
            />
        </button>
    )
}
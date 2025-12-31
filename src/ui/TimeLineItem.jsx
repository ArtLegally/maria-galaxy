export default function TimeLineItem({ date, title, text }) {
    return (
        <div
            style={{
                display: "flex",
                gap: 18,
                marginBottom: 28
            }}
        >
            {/* Точка */}
            <div  
                style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "rgba(255, 255, 255, 0.8)",
                    marginTop: 6,
                    flexShrink: 0
                }}
            />
            
            {/* Контент */}
            <div>
                <div style={{ opacity: 0.6, fontSize: 13 }}>{date}</div>
                <div style={{ fontWeight: 500, marginTop: 4 }}>{title}</div>
                <p style={{ marginTop: 6, opaciy: 0.85, lineHeight: 1.6 }}>
                    {text}
                </p>
            </div>
        </div>
    )
}
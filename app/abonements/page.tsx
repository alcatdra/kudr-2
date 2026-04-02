export default function AbonementsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "32px",
        background:
          "linear-gradient(180deg, #f6fbff 0%, #fffdf8 52%, #f5fbff 100%)",
      }}
    >
      <section
        className="surface-card"
        style={{ width: "min(100%, 720px)", padding: "32px" }}
      >
        <span className="eyebrow">Заглушка страницы</span>
        <h1
          style={{
            margin: "20px 0 0",
            fontFamily: '"Trebuchet MS", "Avenir Next", sans-serif',
            fontSize: "clamp(2rem, 5vw, 3rem)",
            lineHeight: 1.02,
          }}
        >
          Абонементы
        </h1>
        <p
          style={{
            margin: "16px 0 0",
            color: "var(--color-ink-soft)",
            fontSize: "1.125rem",
            lineHeight: 1.6,
          }}
        >
          Страница уже создана как отдельный маршрут. На следующем этапе сюда
          можно вынести полноценную сетку тарифов и условия записи.
        </p>
      </section>
    </main>
  );
}

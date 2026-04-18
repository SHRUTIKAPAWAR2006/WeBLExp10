function Content() {
  const services = ["Web Design", "App Development", "UI/UX"];

  return (
    <section id="services">
      <h2>Our Services</h2>
      <ul>
        {services.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
export default Content;
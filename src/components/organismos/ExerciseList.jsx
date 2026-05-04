import ExerciseItem from "../molecules/ExerciseItem";

const data = [
  {
    title: "Puxada frontal",
    desc: "3 séries x 12 repetições",
    img: "https://via.placeholder.com/60",
  },
  {
    title: "Remada curvada",
    desc: "3 séries x 12 repetições",
    img: "https://via.placeholder.com/60",
  },
  {
    title: "Remada unilateral",
    desc: "3 séries x 12 repetições",
    img: "https://via.placeholder.com/60",
  },
  {
    title: "Levantamento terra",
    desc: "3 séries x 12 repetições",
    img: "https://via.placeholder.com/60",
  },
];

function ExerciseList() {
  return (
    <section className="exercise-list">
      <h2>Exercícios</h2>

      {data.map((item, i) => (
        <ExerciseItem key={i} {...item} />
      ))}
    </section>
  );
}

export default ExerciseList;
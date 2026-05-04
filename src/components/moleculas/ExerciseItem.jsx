import ExerciseImage from "../atoms/ExerciseImage";
import Arrow from "../atoms/Arrow";

function ExerciseItem({ title, desc, img }) {
  return (
    <div className="exercise-item">
      <ExerciseImage src={img} />

      <div className="exercise-info">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>

      <Arrow />
    </div>
  );
}

export default ExerciseItem;
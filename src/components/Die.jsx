export default function Die(props) {
  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white",
  };

  return (
    <button
      onClick={() => props.toggleDice(props.id)}
      className="die"
      style={styles}
    >
      {props.value}
    </button>
  );
}

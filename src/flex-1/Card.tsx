type Props = {
  name: string;
  description: string;
};
export function Card(props: Props) {
  return (
    <div>
      <p>{props.name}</p>
      <p>{props.description}</p>
    </div>
  );
}

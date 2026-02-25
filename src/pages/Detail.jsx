import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Card, Text, Image, Button } from "@mantine/core";

export default function Detail() {
  const { id } = useParams();
  const animal = useSelector(state =>
    state.animals.find(a => a.id === Number(id))
  );

  return (
    <Card shadow="sm" padding="lg">
      <Image src={animal.image} height={200} />
      <Text fw={700}>{animal.name}</Text>
      <Text>{animal.species}</Text>
      <Text>{animal.description}</Text>

      <Link to="/">
        <Button mt="md">Back</Button>
      </Link>
    </Card>
  );
}
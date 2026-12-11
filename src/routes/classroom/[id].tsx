import { useParams } from "@solidjs/router";

export default function ClassroomDetail(){
  const params = useParams();
  return <h1>Classroom { params.id }</h1>
}

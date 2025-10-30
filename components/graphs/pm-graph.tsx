import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";
import Pm25ChartCanvas from "./chart/bar";
export default function PmGraph() {
  return (
    <Card className="w-full border border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
      <CardHeader>
        <h1 className="text-xl text-white font-bold">PM2.5 Levels</h1>
      </CardHeader>
      <CardBody>
        <Pm25ChartCanvas />
      </CardBody>
    </Card>
  );
}
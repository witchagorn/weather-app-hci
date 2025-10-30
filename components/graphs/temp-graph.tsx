import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";
import LineChartCanvas from "./chart/line";
export default function TempGraph() {
  return (
    <Card className="w-full border border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
      <CardHeader>
        <h1 className="text-xl text-white font-bold">Temperature Trend</h1>
      </CardHeader>
      <CardBody>
        <LineChartCanvas />
      </CardBody>
    </Card>
  );
}